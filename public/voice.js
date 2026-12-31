(() => {
  let active = null;
  const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
  window.joinVoiceRoom = async function(room,existingJoin) {
    if (active) return notice('先に現在の通話から退出してください。');
    const base = '/api/v1/voice/rooms/'+encodeURIComponent(room.id);
    let joined;
    try { joined = existingJoin || await api(base+'/participation',{}); } catch(e) { return notice(e.message); }
    const session = joined.session, grant = joined.grant;
    const dialog = el('dialog','voice-dialog'), head = el('div','dialog-head');
    const close = el('button','outline','退出'), mic = el('button','outline','マイクをオン');
    const hand = el('button','outline','挙手'), speak = el('button','outline','発言する');
    const react = el('button','outline','リアクション'), roster = el('div','voice-roster'), state = el('p','','接続中…');
    head.append(el('h2','',room.name || '通話'),close);
    dialog.append(head,state,speak,mic,hand,react,roster); document.body.append(dialog); dialog.showModal();
    const controller = new AbortController(), peers = new Map(), audio = new Set();
    let stream = null, current = joined.room, socket = null, sfu = null, micOn = false, leaving = false, heart;
    active = {dialog};
    const send = async (to,kind,extra = {}) => api(base+'/signals',{session,to,kind,...extra});
    function play(track,pc) {
      const a = el('audio'); a.autoplay = true; a.srcObject = new MediaStream([track]);
      dialog.append(a); audio.add(a); a.play().catch(() => { state.textContent = '音声の再生を許可してください。'; a.controls = true; });
    }
    function closePeer(id) {
      const p = peers.get(id); if (!p) return;
      p.pc.close(); for (const a of p.audio) { a.srcObject = null; a.remove(); audio.delete(a); }
      peers.delete(id);
    }
    function peer(id) {
      if (peers.has(id)) return peers.get(id);
      const pc = new RTCPeerConnection({iceServers:grant.ice_servers,iceTransportPolicy:grant.relay_only ? 'relay' : 'all'});
      const p = {pc,ice:[],audio:new Set(),busy:false}; peers.set(id,p);
      const trans = pc.addTransceiver('audio',{direction:'recvonly'}); p.trans = trans;
      pc.onicecandidate = e => {
        if (e.candidate) send(id,'candidate',{candidate:JSON.stringify(e.candidate.toJSON())}).catch(e => notice(e.message));
      };
      pc.ontrack = e => { const before = new Set(audio); play(e.track,pc); for (const a of audio) if (!before.has(a)) p.audio.add(a); };
      if (micOn && stream) { trans.direction = 'sendrecv'; trans.sender.replaceTrack(stream.getAudioTracks()[0]); }
      return p;
    }
    async function offer(id,restart = false) {
      const p = peer(id); if (p.busy || p.pc.signalingState !== 'stable') return;
      p.busy = true;
      try {
        await p.pc.setLocalDescription(await p.pc.createOffer({iceRestart:restart}));
        await send(id,'offer',{sdp:p.pc.localDescription.sdp});
      } finally { p.busy = false; }
    }
    async function signal(s) {
      const p = peer(s.from), pc = p.pc;
      if (s.kind === 'restart') return offer(s.from,true);
      if (s.kind === 'candidate') {
        for (const c of s.candidates || [s.candidate]) {
          if (!c) continue;
          const candidate = JSON.parse(c);
          if (!pc.remoteDescription) p.ice.push(candidate); else await pc.addIceCandidate(candidate);
        }
        return;
      }
      if (s.kind === 'offer' && pc.signalingState !== 'stable') {
        if (session > s.from) return;
        await pc.setLocalDescription({type:'rollback'});
      }
      await pc.setRemoteDescription({type:s.kind,sdp:s.sdp});
      for (const ice of p.ice.splice(0)) await pc.addIceCandidate(ice);
      if (s.kind === 'offer') {
        if (micOn && stream) {
          const trans = pc.getTransceivers()[0]; trans.direction = 'sendrecv';
          await trans.sender.replaceTrack(stream.getAudioTracks()[0]);
        }
        await pc.setLocalDescription(await pc.createAnswer()); await send(s.from,'answer',{sdp:pc.localDescription.sdp});
      }
    }
    function renderRoom(r) {
      current = r; roster.replaceChildren();
      const me = r.participants?.find(p => p.session === session);
      const speaking = !!(me?.role === 'speaker' || me?.hosting || me?.cohosting);
      mic.disabled = !speaking; speak.disabled = !r.can_speak && !speaking;
      speak.textContent = speaking ? '聞く側に戻る' : '発言する';
      hand.textContent = me?.hand_raised ? '挙手を下げる' : '挙手';
      for (const p of r.participants || []) {
        const row = el('div','',p.account?.display_name || p.account?.acct || '参加者'); roster.append(row);
        if ((me?.hosting || me?.cohosting) && p.account?.id && p.session !== session) {
          const permit = el('button','outline','発言許可');
          permit.onclick = async () => {
            try { renderRoom(await api(base+'/participants/'+p.account.id+'/speaking_permission',{})); }
            catch(e) { notice(e.message); }
          }; row.append(permit);
        }
      }
      if (grant.kind !== 'p2p') return;
      const members = (r.participants || []).filter(p => p.session && p.session !== session);
      const ids = new Set(members.map(p => p.session));
      for (const id of peers.keys()) if (!ids.has(id)) closePeer(id);
      for (const p of members) {
        if ((r.can_speak || ['speaker','host'].includes(p.role) || p.hosting || p.cohosting) && session > p.session && !peers.has(p.session))
          offer(p.session).catch(e => notice(e.message));
      }
    }
    async function connectSfu() {
      const url = new URL(grant.url); if (url.protocol !== 'wss:') throw new Error('音声接続先が無効です。');
      url.searchParams.set('ticket',grant.token); socket = new WebSocket(url);
      sfu = new RTCPeerConnection({iceServers:grant.ice_servers,iceTransportPolicy:grant.relay_only ? 'relay' : 'all'});
      sfu.onicecandidate = e => { if (e.candidate && socket.readyState === WebSocket.OPEN)
        socket.send(JSON.stringify({v:1,type:'candidate',candidate:JSON.stringify(e.candidate.toJSON())})); };
      sfu.ontrack = e => play(e.track,sfu);
      let queue = [];
      socket.onmessage = async e => {
        try {
          const m = JSON.parse(e.data);
          if (m.type === 'offer') {
            await sfu.setRemoteDescription({type:'offer',sdp:m.sdp});
            const trans = sfu.getTransceivers().find(t => t.direction === 'recvonly' || t.currentDirection === 'recvonly');
            if (micOn && stream && trans) await trans.sender.replaceTrack(stream.getAudioTracks()[0]);
            await sfu.setLocalDescription(await sfu.createAnswer());
            socket.send(JSON.stringify({v:1,type:'answer',sdp:sfu.localDescription.sdp}));
            for (const c of queue.splice(0)) await sfu.addIceCandidate(c);
          } else if (m.type === 'candidate') {
            const c = JSON.parse(m.candidate); if (sfu.remoteDescription) await sfu.addIceCandidate(c); else queue.push(c);
          } else if (m.type === 'error' || m.type === 'migrate') state.textContent = '音声接続をやり直してください。';
        } catch(err) { state.textContent = err.message; }
      };
    }
    async function events() {
      while (!leaving) {
        try {
          const res = await fetch(base+'/stream?'+new URLSearchParams({session}),{signal:controller.signal});
          if (!res.ok || !res.body) throw new Error('通話ストリームに接続できません。');
          state.textContent = '通話に接続中';
          const reader = res.body.getReader(), decoder = new TextDecoder(); let buffer = '';
          while (!leaving) {
            const {value,done} = await reader.read(); if (done) break;
            buffer += decoder.decode(value,{stream:true});
            let end;
            while ((end = buffer.indexOf('\n\n')) >= 0) {
              const frame = buffer.slice(0,end); buffer = buffer.slice(end+2);
              const kind = /^event: (.+)$/m.exec(frame)?.[1], data = /^data: (.+)$/m.exec(frame)?.[1];
              if (!kind || !data) continue;
              const msg = JSON.parse(data);
              if (kind === 'state') renderRoom(msg);
              else if (kind === 'signal') await signal(msg);
              else if (kind === 'muted') await setMic(false);
              else if (['removed','replaced','ended'].includes(kind)) { await leave(false); return; }
              else if (kind === 'reaction') state.textContent = msg.emoji || '';
            }
          }
        } catch(e) { if (!leaving) state.textContent = e.message; }
        if (!leaving) await wait(2000);
      }
    }
    async function setMic(on) {
      if (on && !stream) stream = await navigator.mediaDevices.getUserMedia({audio:true});
      micOn = on;
      if (stream) for (const t of stream.getAudioTracks()) t.enabled = on;
      if (grant.kind === 'p2p') {
        for (const [id,p] of peers) {
          p.trans.direction = on ? 'sendrecv' : 'recvonly';
          await p.trans.sender.replaceTrack(on ? stream.getAudioTracks()[0] : null);
          if (session > id) await offer(id); else await send(id,'restart');
        }
      } else if (sfu) {
        const trans = sfu.getTransceivers().find(t => t.sender.track || t.currentDirection === 'sendonly');
        if (trans) await trans.sender.replaceTrack(on ? stream.getAudioTracks()[0] : null);
      }
      await api(base+'/mic',{session,on});
      mic.textContent = on ? 'マイクをオフ' : 'マイクをオン';
    }
    async function leave(notify = true) {
      if (leaving) return;
      if (notify) {
        const query = new URLSearchParams({session});
        const me = current.participants?.find(p => p.session === session);
        if (me?.hosting && (current.participants || []).length > 1) {
          const others = current.participants.filter(p => p.session !== session && p.account?.id);
          const choice = prompt('ホストを引き継ぐ番号、または終了する場合は「終了」\n'+
            others.map((p,i) => (i+1)+' '+(p.account.display_name || p.account.acct)).join('\n'));
          if (!choice) return;
          if (choice === '終了') query.set('end','true');
          else {
            const next = others[Number(choice)-1]; if (!next) return notice('有効な番号を指定してください。');
            query.set('next_host_id',next.account.id);
          }
        }
        try { await api(base+'/participation?'+query,{},'DELETE'); }
        catch(e) { notice(e.message); return; }
      }
      leaving = true; controller.abort(); clearInterval(heart);
      for (const id of peers.keys()) closePeer(id);
      sfu?.close(); socket?.close(); stream?.getTracks().forEach(t => t.stop());
      for (const a of audio) { a.srcObject = null; a.remove(); }
      dialog.close(); dialog.remove(); active = null;
    }
    close.onclick = () => leave(); dialog.oncancel = e => { e.preventDefault(); leave(); };
    mic.onclick = async () => { try { await setMic(!micOn); } catch(e) { notice(e.message); } };
    speak.onclick = async () => {
      try {
        const me = current.participants?.find(p => p.session === session);
        const speaking = me?.role === 'speaker' || me?.hosting || me?.cohosting;
        if (speaking && micOn) await setMic(false);
        renderRoom(await api(base+'/speaker',{},speaking ? 'DELETE' : 'POST'));
      } catch(e) { notice(e.message); }
    };
    react.onclick = async () => {
      const emoji = prompt('リアクションの絵文字','👍'); if (!emoji) return;
      try { await api(base+'/reactions',{emoji}); } catch(e) { notice(e.message); }
    };
    hand.onclick = async () => {
      try {
        const raised = current.participants?.find(p => p.session === session)?.hand_raised;
        await api(base+'/hand',{},raised ? 'DELETE' : 'POST');
      } catch(e) { notice(e.message); }
    };
    heart = setInterval(() => api(base+'/heartbeat',{session}).catch(e => { state.textContent = e.message; }),15000);
    try {
      if (grant.kind === 'sfu') await connectSfu();
      renderRoom(current); events();
    } catch(e) { state.textContent = e.message; }
  };
})();
