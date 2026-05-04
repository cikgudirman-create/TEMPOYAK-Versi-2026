<script>
        // --- DATA GAME ---
        const itemsDB = {
            "niat": { e: "💭", n: "Niat" }, "beras": { e: "🌾", n: "Beras" }, "fitrah": { e: "🧺", n: "Zakat Fitrah" },
            "emas": { e: "✨", n: "Emas" }, "tahun": { e: "⏳", n: "Haul" }, "mal": { e: "💰", n: "Zakat Mal" },
            "uang": { e: "💵", n: "Uang" }, "masjid": { e: "🕌", n: "Masjid" }, "infak": { e: "📥", n: "Infak" },
            "senyum": { e: "😊", n: "Senyum" }, "ikhlas": { e: "💖", n: "Ikhlas" }, "sedekah": { e: "🤲", n: "Sedekah" },
            "prestasi": { e: "🏆", n: "Prestasi" }, "hadiah": { e: "🎁", n: "Hadiah" }, "jiwa": { e: "👤", n: "Jiwa Suci" },
            "fakir": { e: "👳", n: "Fakir Miskin" }, "nishab": { e: "📏", n: "Nishab" }, "harta": { e: "💼", n: "Harta" },
            "dagang": { e: "🏪", n: "Berdagang" }, "toko": { e: "📦", n: "Stok Barang" }, "z_niaga": { e: "💹", n: "Zakat Niaga" },
            "padi": { e: "🌱", n: "Panen Padi" }, "air": { e: "💧", n: "Pengairan" }, "z_tani": { e: "🚜", n: "Zakat Tani" },
            "kerja": { e: "👔", n: "Bekerja" }, "gaji": { e: "💳", n: "Gaji Profesi" }, "z_profesi": { e: "🩺", n: "Zakat Profesi" },
            "ilmu": { e: "📚", n: "Berbagi Ilmu" }, "tenaga": { e: "💪", n: "Bantu Tenaga" }, "s_nonmateri": { e: "🌟", n: "Sedekah Jariyah" }
        };

        const bankRecipes = [
            { id: "fitrah", in: ["niat", "beras"], msg: "Zakat fitrah wajib bagi setiap muslim sebelum Idul Fitri." },
            { id: "jiwa", in: ["fitrah", "ikhlas"], msg: "Zakat fitrah berfungsi mensucikan jiwa dari sifat kikir." },
            { id: "sedekah", in: ["senyum", "ikhlas"], msg: "Senyummu di hadapan saudaramu adalah sedekah." },
            { id: "infak", in: ["uang", "masjid"], msg: "Infak adalah mengeluarkan sebagian harta untuk kemaslahatan umat." },
            { id: "mal", in: ["emas", "tahun"], msg: "Zakat Mal wajib dikeluarkan jika harta sudah tersimpan selama 1 tahun (Haul)." },
            { id: "nishab", in: ["emas", "harta"], msg: "Nishab adalah batas minimal jumlah harta yang wajib dizakati." },
            { id: "z_niaga", in: ["dagang", "toko"], msg: "Zakat perniagaan dihitung dari modal dan keuntungan yang berputar." },
            { id: "fakir", in: ["fitrah", "harta"], msg: "Penerima zakat utama adalah fakir dan miskin." },
            { id: "z_tani", in: ["padi", "air"], msg: "Zakat pertanian dikeluarkan setiap kali panen jika mencapai nishab." },
            { id: "z_profesi", in: ["kerja", "gaji"], msg: "Zakat profesi dikeluarkan dari penghasilan rutin bulanan." },
            { id: "s_nonmateri", in: ["ilmu", "tenaga"], msg: "Sedekah tidak selalu uang; ilmu dan tenaga juga sangat bermanfaat." },
            { id: "hadiah", in: ["prestasi", "ikhlas"], msg: "Hadiah adalah pemberian untuk memuliakan seseorang atas kebaikannya." }
        ];

        const bankQuizzes = [
            { q: "Kapan batas akhir waktu membayar Zakat Fitrah?", o: ["Setelah Salat Id", "Sebelum Salat Id", "Akhir tahun", "Awal Ramadan"], a: 1 },
            { q: "Berapa kadar Zakat Fitrah dalam kilogram?", o: ["1.5 kg", "3.5 kg", "2.5 kg", "5.0 kg"], a: 2 },
            { q: "Apa nama istilah masa simpan harta selama satu tahun?", o: ["Nishab", "Haul", "Kadar", "Zakat"], a: 1 },
            { q: "Syarat minimal jumlah harta untuk dizakati disebut...", o: ["Nishab", "Pajak", "Iuran", "Infaq"], a: 0 },
            { q: "Pemberian yang didasarkan atas prestasi disebut...", o: ["Zakat", "Sogokan", "Hadiah", "Upah"], a: 2 },
            { q: "Manakah sedekah yang paling mudah dilakukan?", o: ["Memberi uang", "Senyum tulus", "Membangun masjid", "Puasa"], a: 1 },
            { q: "Berapa jumlah golongan (Asnaf) penerima zakat?", o: ["5 golongan", "10 golongan", "8 golongan", "12 golongan"], a: 2 },
            { q: "Zakat yang dikeluarkan dari penghasilan bekerja disebut...", o: ["Zakat Mal", "Zakat Profesi", "Zakat Fitrah", "Zakat Dagang"], a: 1 },
            { q: "Apakah zakat pertanian harus menunggu satu tahun?", o: ["Ya, harus haul", "Tidak, tiap panen", "Tiap bulan", "Tiap menanam"], a: 1 },
            { q: "Memberi bantuan tenaga termasuk jenis...", o: ["Pajak", "Zakat", "Sedekah Jariyah", "Upah"], a: 2 }
        ];

        // --- LOGIKA PERMAINAN ---
        let currentLevel = 1, foundRecipes = [], quizIdx = 0, activeRecipes = [], quizQueue = [];
        let isMuted = false;

        function openLevelSelect() { 
            const bgm = document.getElementById('bgm');
            if (!isMuted) bgm.play().catch(() => {});
            document.getElementById('modal-level').style.display='flex'; 
        }

        function goHome() { window.location.reload(); }

        function initLevel(l) {
            const bgm = document.getElementById('bgm');
            if (!isMuted) bgm.play().catch(()=>{});
            currentLevel = l; foundRecipes = []; quizIdx = 0;
            document.getElementById('modal-level').style.display='none';
            document.getElementById('screen-home').classList.remove('active');
            document.getElementById('screen-game').classList.add('active');
            document.getElementById('level-indicator').innerHTML = `<img src="level${l}.png">`;

            let count = (l === 1) ? 3 : (l === 2 ? 4 : 5);
            let pool = (l === 1) ? bankRecipes.slice(0, 4) : (l === 2 ? bankRecipes.slice(4, 8) : bankRecipes.slice(8, 12));
            activeRecipes = pool.sort(() => 0.5 - Math.random()).slice(0, count);
            quizQueue = [...bankQuizzes].sort(() => 0.5 - Math.random()).slice(0, 3);
            renderMissions(); renderLibrary();
        }

        function renderMissions() {
            const panel = document.getElementById('mission-panel'); panel.innerHTML = '';
            activeRecipes.forEach((r, i) => {
                const div = document.createElement('div'); div.className = 'mission-slot';
                div.id = `m-${r.id}-${i}`;
                div.innerHTML = `<div style="font-size:20px">?</div><div>${itemsDB[r.id].n}</div>`;
                panel.appendChild(div);
            });
        }

        function renderLibrary() {
            const lib = document.getElementById('library'); lib.innerHTML = '';
            let ingredients = [];
            activeRecipes.forEach(r => ingredients.push(...r.in));
            [...new Set(ingredients)].forEach(k => {
                const el = document.createElement('div'); el.className = 'token';
                el.innerHTML = `<div class="emoji">${itemsDB[k].e}</div><div class="label">${itemsDB[k].n}</div>`;
                el.onmousedown = (e) => startDrag(k, e);
                el.ontouchstart = (e) => startDrag(k, e);
                lib.appendChild(el);
            });
        }

        function startDrag(id, e) {
            const cx = e.touches ? e.touches[0].clientX : e.clientX;
            const cy = e.touches ? e.touches[0].clientY : e.clientY;
            const drag = document.createElement('div'); drag.className = 'token dragging';
            drag.innerHTML = `<div class="emoji">${itemsDB[id].e}</div><div class="label">${itemsDB[id].n}</div>`;
            document.body.appendChild(drag);
            const move = (x, y) => { drag.style.left = (x-40)+'px'; drag.style.top = (y-40)+'px'; };
            move(cx, cy);
            const onMove = (me) => move(me.touches ? me.touches[0].clientX : me.clientX, me.touches ? me.touches[0].clientY : me.clientY);
            const onEnd = () => { checkMerge(id, drag.getBoundingClientRect()); drag.remove(); document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onEnd); document.removeEventListener('touchmove', onMove); document.removeEventListener('touchend', onEnd); };
            document.addEventListener('mousemove', onMove); document.addEventListener('mouseup', onEnd);
            document.addEventListener('touchmove', onMove, {passive:false}); document.addEventListener('touchend', onEnd);
        }

        function checkMerge(id, rect) {
            const ws = document.getElementById('workspace'); const wsRect = ws.getBoundingClientRect();
            if (rect.top < wsRect.bottom && rect.bottom > wsRect.top) {
                const existing = ws.getElementsByClassName('token');
                for (let it of existing) {
                    const r = it.getBoundingClientRect();
                    if (Math.abs(rect.left - r.left) < 60 && Math.abs(rect.top - r.top) < 60) {
                        const targetId = it.dataset.id;
                        const match = activeRecipes.find(rcp => rcp.in.includes(id) && rcp.in.includes(targetId) && id !== targetId);
                        if (match) { it.remove(); showFound(match); return; }
                    }
                }
                const clone = document.createElement('div'); clone.className = 'token'; clone.dataset.id = id;
                clone.style.position = 'absolute'; clone.style.left = (rect.left - wsRect.left) + 'px'; clone.style.top = (rect.top - wsRect.top) + 'px';
                clone.innerHTML = `<div class="emoji">${itemsDB[id].e}</div><div class="label">${itemsDB[id].n}</div>`;
                clone.onmousedown = (e) => { clone.remove(); startDrag(id, e); }; ws.appendChild(clone); playSfx('pop');
            }
        }

        function showFound(recipe) {
            playSfx('correct'); const slots = document.querySelectorAll('.mission-slot:not(.done)');
            for(let s of slots) { if(s.id.includes(recipe.id)) { s.classList.add('done'); s.innerHTML = `<div style="font-size:24px">${itemsDB[recipe.id].e}</div><div>${itemsDB[recipe.id].n}</div>`; break; } }
            document.getElementById('f-emoji').innerText = itemsDB[recipe.id].e;
            document.getElementById('f-title').innerText = itemsDB[recipe.id].n;
            document.getElementById('f-msg').innerText = recipe.msg;
            document.getElementById('modal-found').style.display = 'flex'; foundRecipes.push(recipe.id);
        }

        function closeFound() { document.getElementById('modal-found').style.display = 'none'; if (foundRecipes.length >= activeRecipes.length) setTimeout(startQuiz, 600); }
        function startQuiz() { quizIdx = 0; document.getElementById('modal-quiz').style.display = 'flex'; renderQuiz(); }

        function renderQuiz() {
            if (quizIdx >= quizQueue.length) { playSfx('win'); alert("Alhamdulillah! Level Selesai."); window.location.reload(); return; }
            const q = quizQueue[quizIdx]; document.getElementById('q-text').innerText = q.q;
            const opt = document.getElementById('q-options'); opt.innerHTML = '';
            q.o.forEach((txt, i) => {
                const b = document.createElement('button'); b.className = 'quiz-opt'; b.innerText = String.fromCharCode(65+i) + ". " + txt;
                b.onclick = () => { if (i === q.a) { b.classList.add('correct'); playSfx('correct'); setTimeout(()=> { quizIdx++; renderQuiz(); }, 1000); } else { b.classList.add('wrong'); playSfx('wrong'); } };
                opt.appendChild(b);
            });
        }

        function toggleSound() { isMuted = !isMuted; const bgm = document.getElementById('bgm'); isMuted ? bgm.pause() : bgm.play(); }
        function toggleFullScreen() { if (!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen(); }
        function clearWorkspace() { document.getElementById('workspace').innerHTML = ''; playSfx('pop'); }
        function playSfx(id) { if(!isMuted) { const s = document.getElementById('sfx-'+id); if(s){ s.currentTime=0; s.play().catch(()=>{}); } } }
    </script>
</body>
</html>