/* ======================================================================
       1. DATE INIȚIALE (16 produse realiste + 2 utilizatori + 3 comenzi)
       ====================================================================== */
    var CATEGORII = ['Procesoare', 'Plăci video', 'Plăci de bază', 'Memorii RAM', 'SSD / Stocare', 'Surse', 'Carcase', 'Răcire'];
    var STATUSURI = ['În așteptare', 'În procesare', 'Expediată', 'Livrată', 'Anulată'];

    var utilizatoriInitiali = [
      { id: 1, nume: 'Administrator PiesePC', email: 'admin@piesepc.ro', telefon: '0740 000 111', parola: 'admin123', rol: 'admin', oras: 'Sibiu', adresa: 'Str. Independenței nr. 14' },
      { id: 2, nume: 'Ion Popescu', email: 'ion.popescu@email.ro', telefon: '0742 331 990', parola: 'client123', rol: 'client', oras: 'Sibiu', adresa: 'Str. Mihai Viteazu nr. 22' }
    ];

    var produseInitiale = [
      { id: 1, sku: 'CPU-5600', nume: 'AMD Ryzen 5 5600 Box', brand: 'AMD', categorie: 'Procesoare', pret: 599, pretVechi: 699, stoc: 12, garantie: '36 luni', specs: '6 nuclee / 12 fire, 3.5 GHz, Socket AM4', popularitate: 98, imagineProdus: './img/amd5600.jpg' },
      { id: 2, sku: 'CPU-7600', nume: 'AMD Ryzen 5 7600 Box', brand: 'AMD', categorie: 'Procesoare', pret: 949, pretVechi: 0, stoc: 8, garantie: '36 luni', specs: '6 nuclee / 12 fire, 3.8 GHz, Socket AM5', popularitate: 92, imagineProdus: './img/AMDRyzen57600 Box.jpg' },
      { id: 3, sku: 'CPU-12400F', nume: 'Intel Core i5-12400F Box', brand: 'Intel', categorie: 'Procesoare', pret: 649, pretVechi: 729, stoc: 6, garantie: '36 luni', specs: '6 nuclee / 12 fire, 2.5 GHz, LGA1700', popularitate: 95, imagineProdus: './img/Intelcorei512400.jpg' },
      { id: 4, sku: 'GPU-4060', nume: 'ASUS Dual GeForce RTX 4060 8GB', brand: 'ASUS', categorie: 'Plăci video', pret: 1599, pretVechi: 1749, stoc: 5, garantie: '36 luni', specs: '8GB GDDR6, 128-bit, DLSS 3', popularitate: 97, imagineProdus: './img/ASUSgeforce4060jpg.jpg' },
      { id: 5, sku: 'GPU-7600', nume: 'Sapphire PULSE Radeon RX 7600 8GB', brand: 'Sapphire', categorie: 'Plăci video', pret: 1349, pretVechi: 0, stoc: 3, garantie: '36 luni', specs: '8GB GDDR6, RDNA 3, HDMI / 3x DP', popularitate: 86, imagineProdus: './img/Sapphire PULSE Radeon RX 7600 8GB.jpg' },
      { id: 6, sku: 'GPU-4070S', nume: 'Gigabyte GeForce RTX 4070 SUPER 12GB', brand: 'Gigabyte', categorie: 'Plăci video', pret: 3299, pretVechi: 3599, stoc: 2, garantie: '36 luni', specs: '12GB GDDR6X, Windforce 3X', popularitate: 94, imagineProdus: './img/GigabyteGeForceRTX4070SUPER12GB.jpg' },
      { id: 7, sku: 'MB-B550', nume: 'MSI B550-A PRO ATX', brand: 'MSI', categorie: 'Plăci de bază', pret: 529, pretVechi: 599, stoc: 9, garantie: '36 luni', specs: 'Socket AM4, DDR4, 2x M.2 NVMe', popularitate: 88, imagineProdus: './img/MSI B550-A PRO ATX.jpg' },
      { id: 8, sku: 'MB-B650', nume: 'Gigabyte B650 GAMING X AX', brand: 'Gigabyte', categorie: 'Plăci de bază', pret: 899, pretVechi: 0, stoc: 4, garantie: '36 luni', specs: 'Socket AM5, DDR5, Wi-Fi 6E', popularitate: 89, imagineProdus: './img/Gigabyte B650 GAMING X AX.jpg' },
      { id: 9, sku: 'RAM-16D4', nume: 'Kingston FURY Beast 16GB (2x8GB) DDR4', brand: 'Kingston', categorie: 'Memorii RAM', pret: 219, pretVechi: 259, stoc: 18, garantie: '60 luni', specs: '3200 MHz, CL16, Dual-Channel', popularitate: 96, imagineProdus: './img/Kingston16gb.jpg' },
      { id: 10, sku: 'RAM-32D5', nume: 'Corsair Vengeance 32GB (2x16GB) DDR5', brand: 'Corsair', categorie: 'Memorii RAM', pret: 499, pretVechi: 0, stoc: 11, garantie: '60 luni', specs: '5600 MHz, CL36, AMD EXPO / XMP', popularitate: 91, imagineProdus: './img/CorsairVengeance 32GB(2x16GB)DDR5.jpg' },
      { id: 11, sku: 'SSD-980P', nume: 'Samsung 980 PRO 1TB NVMe M.2', brand: 'Samsung', categorie: 'SSD / Stocare', pret: 449, pretVechi: 519, stoc: 10, garantie: '60 luni', specs: 'PCIe 4.0 x4, citire 7000 MB/s', popularitate: 99, imagineProdus: './img/980pro.jpg' },
      { id: 12, sku: 'SSD-SN770', nume: 'WD Black SN770 1TB NVMe M.2', brand: 'Western Digital', categorie: 'SSD / Stocare', pret: 349, pretVechi: 0, stoc: 14, garantie: '60 luni', specs: 'PCIe 4.0, citire 5150 MB/s', popularitate: 90, imagineProdus: './img/WD Black SN770 1TB NVMe M.2.jpg' },
      { id: 13, sku: 'PSU-650W', nume: 'Seasonic B12 BC-650 650W', brand: 'Seasonic', categorie: 'Surse', pret: 319, pretVechi: 369, stoc: 7, garantie: '60 luni', specs: '80+ Bronze, ATX, protecții complete', popularitate: 87, imagineProdus: './img/Seasonic B12 BC-650 650W.jpg' },
      { id: 14, sku: 'CASE-CC560', nume: 'Deepcool CC560 V2 Black', brand: 'Deepcool', categorie: 'Carcase', pret: 279, pretVechi: 0, stoc: 0, garantie: '24 luni', specs: 'Mid-Tower ATX, 4 ventilatoare incluse', popularitate: 84, imagineProdus: './img/Deepcool CC560 V2 Black.jpg' },
      { id: 15, sku: 'COOL-F36', nume: 'ARCTIC Freezer 36 Black', brand: 'ARCTIC', categorie: 'Răcire', pret: 169, pretVechi: 199, stoc: 13, garantie: '72 luni', specs: '2x 120mm PWM, AM4/AM5/LGA1700', popularitate: 93, imagineProdus: './img/ARCTICFreezer36Black.jpg' },
      { id: 16, sku: 'COOL-LF3', nume: 'ARCTIC Liquid Freezer III 240', brand: 'ARCTIC', categorie: 'Răcire', pret: 389, pretVechi: 0, stoc: 3, garantie: '72 luni', specs: 'Răcire lichidă AIO 240mm', popularitate: 85, imagineProdus: './img/ARCTIC Liquid Freezer III 240.jpg' }
    ];

    var comenziInitiale = [
      {
        id: 1001, cod: 'PPC-1001', data: '2026-12-20', status: 'Livrată', userId: 2,
        tipClient: 'PF', firma: '', cui: '', regCom: '',
        nume: 'Ion Popescu', email: 'ion.popescu@email.ro', telefon: '0742 331 990',
        oras: 'Sibiu', adresa: 'Str. Mihai Viteazu nr. 22', plata: 'Ramburs', codPromo: '',
        items: [{ id: 1, sku: 'CPU-5600', nume: 'AMD Ryzen 5 5600 Box', categorie: 'Procesoare', pret: 599, cantitate: 1 }, { id: 9, sku: 'RAM-16D4', nume: 'Kingston FURY Beast 16GB (2x8GB) DDR4', categorie: 'Memorii RAM', pret: 219, cantitate: 1 }],
        subtotal: 818, reducere: 0, transport: 0, total: 818
      },
      {
        id: 1002, cod: 'PPC-1002', data: '2026-12-22', status: 'Expediată', userId: 2,
        tipClient: 'PF', firma: '', cui: '', regCom: '',
        nume: 'Ion Popescu', email: 'ion.popescu@email.ro', telefon: '0742 331 990',
        oras: 'Sibiu', adresa: 'Str. Mihai Viteazu nr. 22', plata: 'Card online', codPromo: 'ATESTAT10',
        items: [{ id: 11, sku: 'SSD-980P', nume: 'Samsung 980 PRO 1TB NVMe M.2', categorie: 'SSD / Stocare', pret: 449, cantitate: 1 }],
        subtotal: 449, reducere: 45, transport: 25, total: 429
      },
      {
        id: 1003, cod: 'PPC-1003', data: '2026-12-24', status: 'În așteptare', userId: null,
        tipClient: 'PJ', firma: 'SC SoftSibiu SRL', cui: 'RO39112233', regCom: 'J32/440/2021',
        nume: 'Elena Ionescu', email: 'achizitii@softsibiu.ro', telefon: '0722 440 550',
        oras: 'Cluj-Napoca', adresa: 'Str. Observatorului nr. 42', plata: 'Transfer bancar', codPromo: '',
        items: [{ id: 4, sku: 'GPU-4060', nume: 'ASUS Dual GeForce RTX 4060 8GB', categorie: 'Plăci video', pret: 1599, cantitate: 1 }],
        subtotal: 1599, reducere: 0, transport: 0, total: 1599
      }
    ];

    /* Variabile globale */
    var utilizatori = [];
    var produse = [];
    var comenzi = [];
    var cos = [];
    var categorieActiva = 'Toate';
    var codPromoAplicat = false;
    var paginaDupaLogin = null;
    var cantitateDetalii = 1;

    /* Funcție de protecție XSS pentru textele venite din formulare */
    function scapaHTML(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function formatRON(n) {
      return Number(n || 0).toLocaleString('ro-RO') + ' lei';
    }

    /* ======================================================================
       2. TEMĂ DARK / LIGHT MODE
       ====================================================================== */
    function aplicaTema(tema, cuTranzitie) {
      var html = document.documentElement;
      if (cuTranzitie) {
        html.classList.add('tranzitie-tema');
        setTimeout(function () { html.classList.remove('tranzitie-tema'); }, 320);
      }
      if (tema === 'dark') {
        html.setAttribute('data-theme', 'dark');
        document.getElementById('label-tema').textContent = 'Light';
        document.getElementById('btn-tema').title = 'Mod luminos';
        document.getElementById('icon-tema').innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path></svg>';
      } else {
        html.removeAttribute('data-theme');
        document.getElementById('label-tema').textContent = 'Dark';
        document.getElementById('btn-tema').title = 'Mod întunecat';
        document.getElementById('icon-tema').innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
      }
      localStorage.setItem('piesepc_tema', tema);
    }

    function comutaTema() {
      var esteDark = document.documentElement.getAttribute('data-theme') === 'dark';
      aplicaTema(esteDark ? 'light' : 'dark', true);
    }

    /* ======================================================================
       3. STOCARE LOCALĂ (localStorage / sessionStorage)
       ====================================================================== */
    function incarcaDate() {
      try {
        utilizatori = JSON.parse(localStorage.getItem('piesepc_utilizatori')) || JSON.parse(JSON.stringify(utilizatoriInitiali));
        produse = JSON.parse(localStorage.getItem('piesepc_produse')) || JSON.parse(JSON.stringify(produseInitiale));
        comenzi = JSON.parse(localStorage.getItem('piesepc_comenzi')) || JSON.parse(JSON.stringify(comenziInitiale));
        cos = JSON.parse(localStorage.getItem('piesepc_cos')) || [];
      } catch (e) {
        utilizatori = JSON.parse(JSON.stringify(utilizatoriInitiali));
        produse = JSON.parse(JSON.stringify(produseInitiale));
        comenzi = JSON.parse(JSON.stringify(comenziInitiale));
        cos = [];
      }
    }

    function salveazaDate() {
      localStorage.setItem('piesepc_utilizatori', JSON.stringify(utilizatori));
      localStorage.setItem('piesepc_produse', JSON.stringify(produse));
      localStorage.setItem('piesepc_comenzi', JSON.stringify(comenzi));
      localStorage.setItem('piesepc_cos', JSON.stringify(cos));
    }

    /* ======================================================================
       4. AUTENTIFICARE ȘI ROLURI (admin / client)
       ====================================================================== */
    function utilizatorCurent() {
      var id = sessionStorage.getItem('piesepc_user_id');
      if (!id) return null;
      for (var i = 0; i < utilizatori.length; i++) {
        if (String(utilizatori[i].id) === String(id)) return utilizatori[i];
      }
      return null;
    }

    function actualizeazaHeader() {
      var u = utilizatorCurent();
      document.getElementById('nav-login').style.display = u ? 'none' : 'inline-flex';
      document.getElementById('nav-cont').style.display = u ? 'inline-flex' : 'none';
      document.getElementById('nav-admin').style.display = (u && u.rol === 'admin') ? 'inline-flex' : 'none';
      if (u) {
        document.getElementById('nav-cont').textContent = u.nume.split(' ')[0];
      }
    }

    function completeazaDemo(email, parola) {
      document.getElementById('login-email').value = email;
      document.getElementById('login-parola').value = parola;
    }

    function arataTabAuth(tab) {
      document.getElementById('auth-tab-btn-login').classList.toggle('activ', tab === 'login');
      document.getElementById('auth-tab-btn-inregistrare').classList.toggle('activ', tab === 'inregistrare');
      var elLogin = document.getElementById('auth-tab-login');
      var elReg = document.getElementById('auth-tab-inregistrare');
      elLogin.classList.remove('activ');
      elReg.classList.remove('activ');
      void elLogin.offsetWidth;
      (tab === 'login' ? elLogin : elReg).classList.add('activ');
      document.getElementById('auth-mesaj').innerHTML = '';
    }

    function autentificaUtilizator(e) {
      e.preventDefault();
      var email = document.getElementById('login-email').value.trim().toLowerCase();
      var parola = document.getElementById('login-parola').value;
      var gasit = null;
      for (var i = 0; i < utilizatori.length; i++) {
        if (utilizatori[i].email.toLowerCase() === email && utilizatori[i].parola === parola) {
          gasit = utilizatori[i];
          break;
        }
      }
      if (!gasit) {
        document.getElementById('auth-mesaj').innerHTML = '<div class="alerta alerta-eroare">Email sau parolă incorectă.</div>';
        return;
      }
      sessionStorage.setItem('piesepc_user_id', String(gasit.id));
      actualizeazaHeader();
      arataToast('Bun venit, ' + gasit.nume + '!');
      var dest = paginaDupaLogin || (gasit.rol === 'admin' ? 'admin' : 'magazin');
      paginaDupaLogin = null;
      if (dest === 'admin' && gasit.rol !== 'admin') dest = 'magazin';
      arataPagina(dest);
    }

    function inregistreazaClient(e) {
      e.preventDefault();
      var nume = document.getElementById('reg-nume').value.trim();
      var email = document.getElementById('reg-email').value.trim().toLowerCase();
      var telefon = document.getElementById('reg-telefon').value.trim();
      var parola = document.getElementById('reg-parola').value;
      var conf = document.getElementById('reg-confirmare').value;

      if (parola !== conf) {
        document.getElementById('auth-mesaj').innerHTML = '<div class="alerta alerta-eroare">Parolele nu coincid.</div>';
        return;
      }
      for (var i = 0; i < utilizatori.length; i++) {
        if (utilizatori[i].email.toLowerCase() === email) {
          document.getElementById('auth-mesaj').innerHTML = '<div class="alerta alerta-eroare">Există deja un cont cu acest email.</div>';
          return;
        }
      }
      var nou = { id: Date.now(), nume: nume, email: email, telefon: telefon, parola: parola, rol: 'client', oras: '', adresa: '' };
      utilizatori.push(nou);
      salveazaDate();
      sessionStorage.setItem('piesepc_user_id', String(nou.id));
      actualizeazaHeader();
      arataToast('Cont creat cu succes!');
      arataPagina(paginaDupaLogin || 'magazin');
      paginaDupaLogin = null;
    }

    function deconecteaza() {
      sessionStorage.removeItem('piesepc_user_id');
      actualizeazaHeader();
      arataToast('Te-ai deconectat.');
      arataPagina('magazin');
    }

    /* ======================================================================
       5. NAVIGARE, MODALE & TOAST-URI
       ====================================================================== */
    function arataPagina(id) {
      var u = utilizatorCurent();

      // Protecție strictă rute
      if (id === 'admin') {
        if (!u) { paginaDupaLogin = 'admin'; id = 'login'; }
        else if (u.rol !== 'admin') { arataToast('Acces permis doar administratorului.'); id = 'magazin'; }
      }
      if ((id === 'cont' || id === 'checkout') && !u) {
        paginaDupaLogin = id;
        arataToast('Autentifică-te pentru a continua.');
        id = 'login';
      }

      var pagini = ['magazin', 'urmarire', 'login', 'checkout', 'cont', 'admin'];
      for (var i = 0; i < pagini.length; i++) {
        var el = document.getElementById('pagina-' + pagini[i]);
        el.classList.remove('activa');
        var nav = document.getElementById('nav-' + pagini[i]);
        if (nav) nav.classList.remove('activ');
      }

      var target = document.getElementById('pagina-' + id);
      void target.offsetWidth; // Repornește animația CSS la fiecare intrare
      target.classList.add('activa');
      var navAct = document.getElementById('nav-' + id);
      if (navAct) navAct.classList.add('activ');

      if (window.location.hash !== '#' + id) {
        history.replaceState(null, '', '#' + id);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (id === 'magazin') deseneazaProduse();
      if (id === 'checkout') deseneazaCheckout();
      if (id === 'cont') deseneazaContulMeu();
      if (id === 'admin') deseneazaAdminSumar();
    }

    function deschideModal(id) { document.getElementById(id).classList.add('deschis'); }
    function inchideModal(id) { document.getElementById(id).classList.remove('deschis'); }

    function arataToast(mesaj) {
      var wrap = document.getElementById('toast-container');
      var el = document.createElement('div');
      el.className = 'toast';
      el.textContent = mesaj;
      wrap.appendChild(el);
      requestAnimationFrame(function () { el.classList.add('vizibil'); });
      setTimeout(function () {
        el.classList.remove('vizibil');
        setTimeout(function () { el.remove(); }, 260);
      }, 2800);
    }

    /* ======================================================================
       6. MAGAZIN, ILUSTRAȚII
       ====================================================================== */
    function svgCategorie(cat) {
      var s = 'var(--svg-stroke)', f = 'var(--svg-fill)', a = 'var(--accent)';
      if (cat === 'Procesoare') return '<svg width="70" height="52" viewBox="0 0 80 56" fill="none"><rect x="20" y="8" width="40" height="40" rx="4" fill="' + f + '" stroke="' + s + '" stroke-width="2"/><rect x="29" y="17" width="22" height="22" rx="2" stroke="' + a + '" stroke-width="2"/></svg>';
      if (cat === 'Plăci video') return '<svg width="70" height="52" viewBox="0 0 80 56" fill="none"><rect x="6" y="14" width="68" height="28" rx="4" fill="' + f + '" stroke="' + s + '" stroke-width="2"/><circle cx="28" cy="28" r="7" stroke="' + a + '" stroke-width="2"/><circle cx="48" cy="28" r="7" stroke="' + s + '" stroke-width="2"/></svg>';
      if (cat === 'Plăci de bază') return '<svg width="54" height="56" viewBox="0 0 64 64" fill="none"><rect x="12" y="6" width="40" height="52" rx="3" fill="' + f + '" stroke="' + s + '" stroke-width="2"/><rect x="20" y="14" width="12" height="12" stroke="' + a + '" stroke-width="2"/></svg>';
      if (cat === 'Memorii RAM') return '<svg width="70" height="52" viewBox="0 0 80 56" fill="none"><rect x="8" y="18" width="64" height="18" rx="3" fill="' + f + '" stroke="' + s + '" stroke-width="2"/><rect x="16" y="23" width="8" height="8" fill="' + a + '"/><rect x="30" y="23" width="8" height="8" fill="' + a + '"/></svg>';
      if (cat === 'SSD / Stocare') return '<svg width="70" height="52" viewBox="0 0 80 56" fill="none"><rect x="10" y="18" width="60" height="20" rx="3" fill="' + f + '" stroke="' + s + '" stroke-width="2"/><rect x="18" y="24" width="18" height="8" fill="' + a + '"/></svg>';
      if (cat === 'Surse') return '<svg width="64" height="52" viewBox="0 0 72 56" fill="none"><rect x="8" y="10" width="56" height="36" rx="3" fill="' + f + '" stroke="' + s + '" stroke-width="2"/><circle cx="46" cy="28" r="9" stroke="' + s + '" stroke-width="2"/></svg>';
      if (cat === 'Carcase') return '<svg width="52" height="56" viewBox="0 0 60 64" fill="none"><rect x="16" y="6" width="28" height="52" rx="3" fill="' + f + '" stroke="' + s + '" stroke-width="2"/><circle cx="30" cy="22" r="5" stroke="' + a + '" stroke-width="2"/></svg>';
      return '<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><rect x="10" y="10" width="44" height="44" rx="6" fill="' + f + '" stroke="' + s + '" stroke-width="2"/><circle cx="32" cy="32" r="10" stroke="' + a + '" stroke-width="2"/></svg>';
    }

    function renderImagineProdus(p) {
      if (p && p.imagineProdus) {
        return '<img class="imagine-produs" data-cat="' + scapaHTML(p.categorie || '') + '" src="' + scapaHTML(p.imagineProdus) + '" alt="' + scapaHTML(p.nume || '') + '">';
      }
      return svgCategorie(p ? p.categorie : '');
    }

    function leagaFallbackImagini(container) {
      if (!container) return;
      container.querySelectorAll('img.imagine-produs').forEach(function (img) {
        img.addEventListener('error', function () {
          var cat = img.getAttribute('data-cat') || '';
          img.outerHTML = svgCategorie(cat);
        }, { once: true });
      });
    }

    function deseneazaCategorii() {
      var toate = ['Toate'].concat(CATEGORII);
      document.getElementById('lista-categorii').innerHTML = toate.map(function (c) {
        return '<button class="pilula-cat ' + (c === categorieActiva ? 'activa' : '') + '" onclick="categorieActiva=\'' + c + '\';deseneazaCategorii();deseneazaProduse();">' + c + '</button>';
      }).join('');
    }

    function gasesteProdus(id) {
      for (var i = 0; i < produse.length; i++) if (produse[i].id === id) return produse[i];
      return null;
    }

    function deseneazaProduse() {
      var q = document.getElementById('camp-cautare').value.trim().toLowerCase();
      var sort = document.getElementById('filtru-sortare').value;
      var doarStoc = document.getElementById('filtru-stoc').checked;

      var lista = produse.filter(function (p) {
        if (categorieActiva !== 'Toate' && p.categorie !== categorieActiva) return false;
        if (doarStoc && p.stoc <= 0) return false;
        if (q && (p.nume + ' ' + p.brand + ' ' + p.sku + ' ' + p.specs).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });

      if (sort === 'pret-cresc') lista.sort(function (a, b) { return a.pret - b.pret; });
      else if (sort === 'pret-desc') lista.sort(function (a, b) { return b.pret - a.pret; });
      else if (sort === 'nume') lista.sort(function (a, b) { return a.nume.localeCompare(b.nume); });
      else lista.sort(function (a, b) { return (b.popularitate || 0) - (a.popularitate || 0); });

      var grid = document.getElementById('grid-produse');
      if (!lista.length) {
        grid.innerHTML = '<div class="panou" style="grid-column:1/-1; text-align:center;">Nu am găsit produse pentru filtrele alese.</div>';
        return;
      }

      grid.innerHTML = lista.map(function (p, idx) {
        var disc = p.pretVechi > p.pret ? Math.round((p.pretVechi - p.pret) / p.pretVechi * 100) : 0;
        var badgeStoc = p.stoc === 0 ? '<span class="badge b-danger">Indisponibil</span>'
          : p.stoc <= 3 ? '<span class="badge b-warn">Stoc redus (' + p.stoc + ')</span>'
          : '<span class="badge b-ok">În stoc</span>';
        var delay = Math.min(idx * 25, 220);

        return '<article class="card-produs" style="animation-delay:' + delay + 'ms">' +
          '<div>' +
            '<div class="poza-svg" style="cursor:pointer;" onclick="deschideDetaliiProdus(' + p.id + ')">' +
              (disc > 0 ? '<span class="tag-reducere">-' + disc + '%</span>' : '') +
              renderImagineProdus(p) +
              '<span class="cod-sku">' + scapaHTML(p.sku) + '</span>' +
            '</div>' +
            '<div class="card-meta"><span class="card-cat">' + scapaHTML(p.categorie) + '</span>' + badgeStoc + '</div>' +
            '<div class="card-titlu" onclick="deschideDetaliiProdus(' + p.id + ')">' + scapaHTML(p.nume) + '</div>' +
            '<div class="card-specs">' + scapaHTML(p.specs) + '</div>' +
          '</div>' +
          '<div>' +
            '<div class="card-pret-rand tabular">' +
              '<span class="pret-curent">' + formatRON(p.pret) + '</span>' +
              (p.pretVechi > p.pret ? '<span class="pret-vechi">' + formatRON(p.pretVechi) + '</span>' : '') +
            '</div>' +
            '<div class="card-actiuni">' +
              '<button class="btn btn-secundar btn-mic" onclick="deschideDetaliiProdus(' + p.id + ')">Detalii</button>' +
              '<button class="btn btn-principal btn-mic" ' + (p.stoc === 0 ? 'disabled' : '') + ' onclick="adaugaInCos(' + p.id + ',1)">Adaugă</button>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');

      leagaFallbackImagini(grid);
    }

    function deschideDetaliiProdus(id) {
      var p = gasesteProdus(id);
      if (!p) return;
      cantitateDetalii = 1;
      var modalBody = document.getElementById('continut-modal-detalii');
      modalBody.innerHTML =
        '<div style="display:flex; gap:18px; flex-wrap:wrap;">' +
          '<div class="poza-svg" style="width:190px; height:150px; flex-shrink:0;">' + renderImagineProdus(p) + '<span class="cod-sku">' + scapaHTML(p.sku) + '</span></div>' +
          '<div style="flex:1; min-width:220px;">' +
            '<span class="card-cat">' + scapaHTML(p.categorie) + ' · ' + scapaHTML(p.brand) + '</span>' +
            '<h3 style="font-size:18px; margin:4px 0 8px;">' + scapaHTML(p.nume) + '</h3>' +
            '<p class="text-mic" style="margin-bottom:8px;">' + scapaHTML(p.specs) + '</p>' +
            '<p style="font-size:13px; margin-bottom:10px;">Garanție: <strong>' + scapaHTML(p.garantie) + '</strong> · Stoc: <strong>' + p.stoc + ' buc.</strong></p>' +
            '<div class="card-pret-rand tabular"><span class="pret-curent" style="font-size:22px;">' + formatRON(p.pret) + '</span>' + (p.pretVechi > p.pret ? '<span class="pret-vechi">' + formatRON(p.pretVechi) + '</span>' : '') + '</div>' +
            '<div style="display:flex; gap:8px; align-items:center; margin-top:8px;">' +
              '<button class="btn btn-secundar btn-mic" onclick="if(cantitateDetalii>1){cantitateDetalii--;document.getElementById(\'det-cant\').textContent=cantitateDetalii;}">-</button>' +
              '<strong id="det-cant" class="tabular" style="min-width:24px; text-align:center;">1</strong>' +
              '<button class="btn btn-secundar btn-mic" onclick="if(cantitateDetalii<' + p.stoc + '){cantitateDetalii++;document.getElementById(\'det-cant\').textContent=cantitateDetalii;}">+</button>' +
              '<button class="btn btn-principal" ' + (p.stoc === 0 ? 'disabled' : '') + ' onclick="adaugaInCos(' + p.id + ', cantitateDetalii); inchideModal(\'modal-detalii\');">Adaugă în coș</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      leagaFallbackImagini(modalBody);
      deschideModal('modal-detalii');
    }

    function copiazaCodPromo() {
      var ta = document.createElement('textarea');
      ta.value = 'ATESTAT10';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      arataToast('Codul ATESTAT10 a fost copiat!');
    }

    /* ======================================================================
       7. COȘ LATERAL (DRAWER) & CHECKOUT PF/PJ
       ====================================================================== */
    function actualizeazaContorCos(cuPop) {
      var total = 0;
      for (var i = 0; i < cos.length; i++) total += cos[i].cantitate;
      var badge = document.getElementById('contor-cos');
      badge.textContent = total;
      if (cuPop) {
        badge.classList.remove('badge-pop');
        void badge.offsetWidth;
        badge.classList.add('badge-pop');
      }
    }

    function adaugaInCos(id, cant) {
      var p = gasesteProdus(id);
      if (!p || p.stoc <= 0) return;
      var gasit = null;
      for (var i = 0; i < cos.length; i++) if (cos[i].id === id) gasit = cos[i];
      var noua = (gasit ? gasit.cantitate : 0) + cant;
      if (noua > p.stoc) { arataToast('Maxim ' + p.stoc + ' buc. disponibile.'); return; }
      if (gasit) gasit.cantitate = noua;
      else cos.push({ id: id, cantitate: cant });
      salveazaDate();
      actualizeazaContorCos(true);
      arataToast('Adăugat în coș: ' + p.nume);
    }

    function schimbaCantCos(id, delta) {
      var p = gasesteProdus(id);
      for (var i = 0; i < cos.length; i++) {
        if (cos[i].id === id) {
          var next = cos[i].cantitate + delta;
          if (next <= 0) cos.splice(i, 1);
          else if (p && next > p.stoc) { arataToast('Stoc maxim atins.'); return; }
          else cos[i].cantitate = next;
          break;
        }
      }
      salveazaDate();
      actualizeazaContorCos(false);
      deseneazaCos();
    }

    function calculeazaCos() {
      var subtotal = 0;
      for (var i = 0; i < cos.length; i++) {
        var p = gasesteProdus(cos[i].id);
        if (p) subtotal += p.pret * cos[i].cantitate;
      }
      var reducere = codPromoAplicat ? Math.round(subtotal * 0.10) : 0;
      var dupa = subtotal - reducere;
      var transport = (dupa === 0 || dupa >= 500) ? 0 : 25;
      return { subtotal: subtotal, reducere: reducere, transport: transport, total: dupa + transport };
    }

    function deschideCos() {
      deseneazaCos();
      document.getElementById('cos-overlay').classList.add('deschis');
      document.getElementById('cos-drawer').classList.add('deschis');
    }
    function inchideCos() {
      document.getElementById('cos-overlay').classList.remove('deschis');
      document.getElementById('cos-drawer').classList.remove('deschis');
    }

    function deseneazaCos() {
      var body = document.getElementById('cos-continut');
      var foot = document.getElementById('cos-footer');
      if (!cos.length) {
        body.innerHTML = '<p class="text-mic" style="text-align:center; padding:40px 10px;">Coșul este gol.</p>';
        foot.innerHTML = '<button class="btn btn-secundar" style="width:100%;" onclick="inchideCos()">Continuă cumpărăturile</button>';
        return;
      }
      body.innerHTML = cos.map(function (it) {
        var p = gasesteProdus(it.id);
        if (!p) return '';
        return '<div class="cos-item">' +
          '<div style="flex:1; min-width:0;"><div style="font-size:13px; font-weight:700;">' + scapaHTML(p.nume) + '</div><div class="text-mic tabular">' + formatRON(p.pret) + '</div>' +
          '<div style="display:flex; gap:6px; align-items:center; margin-top:6px;">' +
            '<button class="btn btn-secundar btn-mic" onclick="schimbaCantCos(' + p.id + ',-1)">-</button>' +
            '<strong class="tabular">' + it.cantitate + '</strong>' +
            '<button class="btn btn-secundar btn-mic" onclick="schimbaCantCos(' + p.id + ',1)">+</button>' +
          '</div></div>' +
          '<div style="text-align:right;"><strong class="tabular">' + formatRON(p.pret * it.cantitate) + '</strong><br><button class="btn btn-pericol btn-mic" style="margin-top:8px;" onclick="schimbaCantCos(' + p.id + ',-999)">Șterge</button></div>' +
        '</div>';
      }).join('');

      var s = calculeazaCos();
      foot.innerHTML =
        '<div style="display:flex; gap:6px; margin-bottom:10px;">' +
          '<input type="text" id="input-promo" placeholder="Cod promo (ATESTAT10)" value="' + (codPromoAplicat ? 'ATESTAT10' : '') + '" style="flex:1;">' +
          '<button class="btn btn-secundar btn-mic" onclick="aplicaPromo()">Aplică</button>' +
        '</div>' +
        '<div style="font-size:12px; line-height:1.7; margin-bottom:10px;" class="tabular">' +
          '<div style="display:flex; justify-content:space-between;"><span>Subtotal</span><strong>' + formatRON(s.subtotal) + '</strong></div>' +
          (s.reducere > 0 ? '<div style="display:flex; justify-content:space-between; color:var(--ok);"><span>Reducere (-10%)</span><strong>-' + formatRON(s.reducere) + '</strong></div>' : '') +
          '<div style="display:flex; justify-content:space-between;"><span>Transport</span><strong>' + (s.transport === 0 ? 'Gratuit' : formatRON(s.transport)) + '</strong></div>' +
          '<div style="display:flex; justify-content:space-between; font-size:15px; border-top:1px solid var(--border); padding-top:6px; margin-top:4px;"><span>Total</span><strong style="color:var(--accent);">' + formatRON(s.total) + '</strong></div>' +
        '</div>' +
        '<button class="btn btn-principal" style="width:100%;" onclick="inchideCos(); arataPagina(\'checkout\');">Finalizează comanda</button>';
    }

    function aplicaPromo() {
      var val = document.getElementById('input-promo').value.trim().toUpperCase();
      codPromoAplicat = (val === 'ATESTAT10');
      arataToast(codPromoAplicat ? 'Codul ATESTAT10 a fost aplicat (-10%).' : 'Cod invalid. Încearcă ATESTAT10.');
      deseneazaCos();
    }

    function deseneazaCheckout() {
      var u = utilizatorCurent();
      var el = document.getElementById('checkout-continut');
      if (!cos.length) {
        el.innerHTML = '<div class="alerta alerta-info">Coșul tău este gol.</div><button class="btn btn-principal" onclick="arataPagina(\'magazin\')">Înapoi la magazin</button>';
        return;
      }
      var s = calculeazaCos();
      el.innerHTML =
        '<form onsubmit="plaseazaComanda(event)">' +
          '<div class="form-grid">' +
            '<div class="form-grup"><label>Tip client</label><select id="chk-tip" onchange="var pj=this.value===\'PJ\';document.getElementById(\'chk-pj\').style.display=pj?\'contents\':\'none\';"><option value="PF">Persoană Fizică</option><option value="PJ">Persoană Juridică</option></select></div>' +
            '<div class="form-grup"><label>Metodă de plată</label><select id="chk-plata"><option value="Ramburs">Ramburs la curier</option><option value="Card online">Card online</option><option value="Transfer bancar">Transfer bancar</option></select></div>' +
            '<div id="chk-pj" style="display:none;">' +
              '<div class="form-grup"><label>Denumire firmă</label><input type="text" id="chk-firma"></div>' +
              '<div class="form-grup"><label>CUI / Nr. Reg. Com.</label><input type="text" id="chk-cui" placeholder="RO123456 / J32/10/2020"></div>' +
            '</div>' +
            '<div class="form-grup"><label>Nume complet *</label><input type="text" id="chk-nume" required value="' + scapaHTML(u.nume) + '"></div>' +
            '<div class="form-grup"><label>Email *</label><input type="email" id="chk-email" required value="' + scapaHTML(u.email) + '"></div>' +
            '<div class="form-grup"><label>Telefon *</label><input type="tel" id="chk-telefon" required value="' + scapaHTML(u.telefon || '') + '"></div>' +
            '<div class="form-grup"><label>Oraș *</label><input type="text" id="chk-oras" required value="' + scapaHTML(u.oras || '') + '"></div>' +
            '<div class="form-grup full"><label>Adresă livrare *</label><input type="text" id="chk-adresa" required value="' + scapaHTML(u.adresa || '') + '"></div>' +
          '</div>' +
          '<div class="alerta alerta-info tabular" style="margin-top:14px;">Total de plată: <strong>' + formatRON(s.total) + '</strong> (TVA inclus, transport: ' + (s.transport === 0 ? 'Gratuit' : formatRON(s.transport)) + ')</div>' +
          '<button type="submit" class="btn btn-principal" style="width:100%;">Plasează comanda</button>' +
        '</form>';
    }

    function plaseazaComanda(e) {
      e.preventDefault();
      var u = utilizatorCurent();
      var s = calculeazaCos();
      var nr = 1001;
      for (var i = 0; i < comenzi.length; i++) if (comenzi[i].id >= nr) nr = comenzi[i].id + 1;

      var items = cos.map(function (it) {
        var p = gasesteProdus(it.id);
        if (p) p.stoc = Math.max(0, p.stoc - it.cantitate);
        return { id: p.id, sku: p.sku, nume: p.nume, categorie: p.categorie, pret: p.pret, cantitate: it.cantitate };
      });

      var tip = document.getElementById('chk-tip').value;
      var noua = {
        id: nr, cod: 'PPC-' + nr, data: new Date().toISOString().slice(0, 10), status: 'În așteptare', userId: u.id,
        tipClient: tip,
        firma: tip === 'PJ' ? document.getElementById('chk-firma').value.trim() : '',
        cui: tip === 'PJ' ? document.getElementById('chk-cui').value.trim() : '',
        regCom: '',
        nume: document.getElementById('chk-nume').value.trim(),
        email: document.getElementById('chk-email').value.trim(),
        telefon: document.getElementById('chk-telefon').value.trim(),
        oras: document.getElementById('chk-oras').value.trim(),
        adresa: document.getElementById('chk-adresa').value.trim(),
        plata: document.getElementById('chk-plata').value,
        codPromo: codPromoAplicat ? 'ATESTAT10' : '',
        items: items, subtotal: s.subtotal, reducere: s.reducere, transport: s.transport, total: s.total
      };

      comenzi.unshift(noua);
      cos = [];
      codPromoAplicat = false;
      salveazaDate();
      actualizeazaContorCos(false);
      arataToast('Comanda ' + noua.cod + ' a fost înregistrată!');

      document.getElementById('checkout-continut').innerHTML =
        '<div class="alerta alerta-ok"><strong>Comanda ' + noua.cod + ' a fost plasată!</strong> Total: ' + formatRON(noua.total) + '</div>' +
        '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
          '<button class="btn btn-principal" onclick="deschideFactura(' + noua.id + ')">Vezi Factura Proformă</button>' +
          '<button class="btn btn-secundar" onclick="document.getElementById(\'input-cod-urmarire\').value=\'' + noua.cod + '\'; arataPagina(\'urmarire\'); cautaComandaUrmarire();">Urmărește comanda</button>' +
          '<button class="btn btn-secundar" onclick="arataPagina(\'magazin\')">Înapoi la magazin</button>' +
        '</div>';
    }

    /* ======================================================================
       8. URMĂRIRE COMANDĂ & CONTUL MEU
       ====================================================================== */
    function badgeStatus(st) {
      var cls = st === 'Livrată' ? 'b-ok' : st === 'Anulată' ? 'b-danger' : st === 'Expediată' ? 'b-info' : 'b-warn';
      return '<span class="badge ' + cls + '">' + scapaHTML(st) + '</span>';
    }

    function cautaComandaUrmarire() {
      var cod = document.getElementById('input-cod-urmarire').value.trim().toUpperCase();
      var rez = document.getElementById('rezultat-urmarire');
      var c = null;
      for (var i = 0; i < comenzi.length; i++) if (comenzi[i].cod.toUpperCase() === cod) c = comenzi[i];
      if (!c) { rez.innerHTML = '<div class="alerta alerta-eroare">Comanda nu a fost găsită.</div>'; return; }

      var pasi = ['În așteptare', 'În procesare', 'Expediată', 'Livrată'];
      var idx = pasi.indexOf(c.status);
      var bara = c.status === 'Anulată'
        ? '<div class="alerta alerta-eroare">Această comandă a fost anulată.</div>'
        : '<div class="pasi-livrare">' + pasi.map(function (p, i) { return '<div class="pas-item ' + (i <= idx ? 'complet' : '') + '"><div class="pas-linie"></div>' + p + '</div>'; }).join('') + '</div>';

      rez.innerHTML =
        '<div style="border:1px solid var(--border); border-radius:8px; padding:14px; background:var(--surface-2);">' +
          '<div style="display:flex; justify-content:space-between; align-items:center;"><strong>' + c.cod + ' · ' + c.data + '</strong>' + badgeStatus(c.status) + '</div>' +
          bara +
          '<p class="text-mic" style="margin-bottom:8px;">Client: ' + scapaHTML(c.nume) + ' · ' + scapaHTML(c.oras) + '</p>' +
          '<div style="display:flex; justify-content:space-between; align-items:center;">' +
            '<strong class="tabular">Total: ' + formatRON(c.total) + '</strong>' +
            '<button class="btn btn-secundar btn-mic" onclick="deschideFactura(' + c.id + ')">Factură Proformă</button>' +
          '</div>' +
        '</div>';
    }

    function deseneazaContulMeu() {
      var u = utilizatorCurent();
      if (!u) return;
      document.getElementById('cont-subtitlu').textContent = u.nume + ' · ' + u.email + ' (' + u.rol + ')';
      document.getElementById('prof-nume').value = u.nume;
      document.getElementById('prof-email').value = u.email;
      document.getElementById('prof-telefon').value = u.telefon || '';
      document.getElementById('prof-oras').value = u.oras || '';
      document.getElementById('prof-adresa').value = u.adresa || '';

      var mele = comenzi.filter(function (c) { return c.userId === u.id || c.email.toLowerCase() === u.email.toLowerCase(); });
      document.getElementById('tabel-comenzile-mele').innerHTML = mele.length
        ? mele.map(function (c) {
          return '<tr><td><strong>' + c.cod + '</strong></td><td>' + c.data + '</td><td>' + c.items.length + ' repere</td><td class="text-dreapta tabular"><strong>' + formatRON(c.total) + '</strong></td><td>' + badgeStatus(c.status) + '</td><td><button class="btn btn-secundar btn-mic" onclick="deschideFactura(' + c.id + ')">Factură</button></td></tr>';
        }).join('')
        : '<tr><td colspan="6" class="text-centru text-mic">Nu ai plasat încă nicio comandă.</td></tr>';
    }

    function salveazaProfil(e) {
      e.preventDefault();
      var u = utilizatorCurent();
      u.nume = document.getElementById('prof-nume').value.trim();
      u.telefon = document.getElementById('prof-telefon').value.trim();
      u.oras = document.getElementById('prof-oras').value.trim();
      u.adresa = document.getElementById('prof-adresa').value.trim();
      salveazaDate();
      actualizeazaHeader();
      document.getElementById('mesaj-profil').innerHTML = '<div class="alerta alerta-ok">Datele au fost salvate!</div>';
      arataToast('Profil actualizat.');
    }

    function schimbaParolaUtilizator(e, tip) {
      e.preventDefault();
      var u = utilizatorCurent();
      var pre = (tip === 'admin') ? 'ap' : 'cp';
      var msgEl = document.getElementById(tip === 'admin' ? 'mesaj-parola-admin' : 'mesaj-parola-client');
      var cur = document.getElementById(pre + '-curenta').value;
      var noua = document.getElementById(pre + '-noua').value;
      var conf = document.getElementById(pre + '-conf').value;

      if (cur !== u.parola) { msgEl.innerHTML = '<div class="alerta alerta-eroare">Parola curentă este greșită.</div>'; return; }
      if (noua !== conf) { msgEl.innerHTML = '<div class="alerta alerta-eroare">Parolele nu coincid.</div>'; return; }
      u.parola = noua;
      salveazaDate();
      e.target.reset();
      msgEl.innerHTML = '<div class="alerta alerta-ok">Parola a fost schimbată!</div>';
      arataToast('Parolă actualizată.');
    }

    /* ======================================================================
       9. FACTURĂ PROFORMĂ PRINTABILĂ
       ====================================================================== */
    function deschideFactura(id) {
      var c = null;
      for (var i = 0; i < comenzi.length; i++) if (comenzi[i].id === id) c = comenzi[i];
      if (!c) return;
      document.getElementById('continut-modal-factura').innerHTML =
        '<div style="display:flex; justify-content:space-between; border-bottom:2px solid var(--text); padding-bottom:10px; margin-bottom:14px;">' +
          '<div><h3 style="font-size:20px;">PiesePC S.R.L.</h3><div class="text-mic">Sibiu, Str. Independenței nr. 14 · CUI: RO44112233</div></div>' +
          '<div style="text-align:right; font-size:13px;"><strong>FACTURĂ PROFORMĂ</strong><br>Cod: <strong>' + c.cod + '</strong><br>Data: ' + c.data + '</div>' +
        '</div>' +
        '<p style="font-size:13px; margin-bottom:12px;"><strong>Client:</strong> ' + scapaHTML(c.firma || c.nume) + ' (' + c.tipClient + ')' + (c.cui ? ' · ' + scapaHTML(c.cui) : '') + '<br><strong>Adresă:</strong> ' + scapaHTML(c.adresa) + ', ' + scapaHTML(c.oras) + ' · ' + scapaHTML(c.telefon) + '</p>' +
        '<table><thead><tr><th>SKU</th><th>Produs</th><th class="text-centru">Cant.</th><th class="text-dreapta">Preț</th><th class="text-dreapta">Valoare</th></tr></thead><tbody>' +
        c.items.map(function (it) {
          return '<tr><td>' + scapaHTML(it.sku) + '</td><td>' + scapaHTML(it.nume) + '</td><td class="text-centru">' + it.cantitate + '</td><td class="text-dreapta tabular">' + formatRON(it.pret) + '</td><td class="text-dreapta tabular"><strong>' + formatRON(it.pret * it.cantitate) + '</strong></td></tr>';
        }).join('') +
        '</tbody></table>' +
        '<div style="text-align:right; margin-top:12px; font-size:13px; line-height:1.7;" class="tabular">' +
          'Subtotal: <strong>' + formatRON(c.subtotal) + '</strong><br>' +
          (c.reducere > 0 ? 'Reducere (' + c.codPromo + '): <strong>-' + formatRON(c.reducere) + '</strong><br>' : '') +
          'Transport: <strong>' + (c.transport === 0 ? 'Gratuit' : formatRON(c.transport)) + '</strong><br>' +
          '<div style="font-size:17px; color:var(--accent); margin-top:4px;">TOTAL (TVA inclus): <strong>' + formatRON(c.total) + '</strong></div>' +
        '</div>';
      deschideModal('modal-factura');
    }

    /* ======================================================================
       10. PANOU ADMIN (6 taburi + Export SQL)
       ====================================================================== */
    function arataTabAdmin(tab) {
      var lista = ['sumar', 'comenzi', 'produse', 'utilizatori', 'sql', 'cont'];
      for (var i = 0; i < lista.length; i++) {
        document.getElementById('admin-btn-' + lista[i]).classList.toggle('activ', lista[i] === tab);
        var pan = document.getElementById('admin-tab-' + lista[i]);
        pan.classList.remove('activ');
        if (lista[i] === tab) { void pan.offsetWidth; pan.classList.add('activ'); }
      }
      if (tab === 'sumar') deseneazaAdminSumar();
      if (tab === 'comenzi') deseneazaAdminComenzi();
      if (tab === 'produse') deseneazaAdminProduse();
      if (tab === 'utilizatori') deseneazaAdminUtilizatori();
      if (tab === 'sql') document.getElementById('bloc-sql').textContent = genereazaSQL();
      if (tab === 'cont') {
        var u = utilizatorCurent();
        document.getElementById('admin-email-afisat').textContent = u.email;
        document.getElementById('admin-nume-input').value = u.nume;
      }
    }

    function deseneazaAdminSumar() {
      var venituri = 0, stocRedus = 0;
      for (var i = 0; i < comenzi.length; i++) if (comenzi[i].status !== 'Anulată') venituri += comenzi[i].total;
      for (var j = 0; j < produse.length; j++) if (produse[j].stoc <= 3) stocRedus++;

      document.getElementById('kpi-grid').innerHTML =
        '<div class="kpi-card ok"><div class="kpi-titlu">Venituri confirmate</div><div class="kpi-valoare tabular">' + formatRON(venituri) + '</div><div class="kpi-sub">Comenzi neanulate</div></div>' +
        '<div class="kpi-card info"><div class="kpi-titlu">Total comenzi</div><div class="kpi-valoare tabular">' + comenzi.length + '</div><div class="kpi-sub">Înregistrate</div></div>' +
        '<div class="kpi-card warn"><div class="kpi-titlu">Produse stoc redus</div><div class="kpi-valoare tabular">' + stocRedus + '</div><div class="kpi-sub">3 bucăți sau mai puțin</div></div>' +
        '<div class="kpi-card"><div class="kpi-titlu">Utilizatori</div><div class="kpi-valoare tabular">' + utilizatori.length + '</div><div class="kpi-sub">Admin + Clienți</div></div>';

      var stCounts = {};
      STATUSURI.forEach(function (s) { stCounts[s] = 0; });
      comenzi.forEach(function (c) { stCounts[c.status] = (stCounts[c.status] || 0) + 1; });
      var maxSt = Math.max(1, comenzi.length);

      document.getElementById('grafic-status').innerHTML = STATUSURI.map(function (s) {
        var pct = Math.round(stCounts[s] / maxSt * 100);
        return '<div class="bara-rand"><div class="bara-etichete"><span>' + s + '</span><strong class="tabular">' + stCounts[s] + '</strong></div><div class="bara-track"><div class="bara-fill" data-width="' + pct + '%"></div></div></div>';
      }).join('');

      var catCounts = {};
      CATEGORII.forEach(function (c) { catCounts[c] = 0; });
      produse.forEach(function (p) { catCounts[p.categorie] = (catCounts[p.categorie] || 0) + 1; });
      var maxCat = Math.max(1, Math.max.apply(null, Object.values(catCounts)));

      document.getElementById('grafic-categorii').innerHTML = CATEGORII.map(function (c) {
        var pct = Math.round(catCounts[c] / maxCat * 100);
        return '<div class="bara-rand"><div class="bara-etichete"><span>' + c + '</span><strong class="tabular">' + catCounts[c] + ' prod.</strong></div><div class="bara-track"><div class="bara-fill" style="background:var(--info);" data-width="' + pct + '%"></div></div></div>';
      }).join('');

      // Animație lină de creștere a barelor
      requestAnimationFrame(function () {
        setTimeout(function () {
          document.querySelectorAll('.bara-fill').forEach(function (el) { el.style.width = el.getAttribute('data-width'); });
        }, 40);
      });

      document.getElementById('tabel-ultimele-comenzi').innerHTML = comenzi.slice(0, 5).map(function (c) {
        return '<tr><td><strong>' + c.cod + '</strong></td><td>' + c.data + '</td><td>' + scapaHTML(c.nume) + '</td><td class="text-dreapta tabular"><strong>' + formatRON(c.total) + '</strong></td><td>' + badgeStatus(c.status) + '</td><td><button class="btn btn-secundar btn-mic" onclick="deschideFactura(' + c.id + ')">Factură</button></td></tr>';
      }).join('');
    }

    function deseneazaAdminComenzi() {
      var q = document.getElementById('admin-cauta-comanda').value.trim().toLowerCase();
      var st = document.getElementById('admin-filtru-status').value;
      var lista = comenzi.filter(function (c) {
        if (st !== 'Toate' && c.status !== st) return false;
        if (q && (c.cod + ' ' + c.nume + ' ' + c.email).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      document.getElementById('tabel-admin-comenzi').innerHTML = lista.map(function (c) {
        var opts = STATUSURI.map(function (s) { return '<option value="' + s + '" ' + (c.status === s ? 'selected' : '') + '>' + s + '</option>'; }).join('');
        return '<tr><td><strong>' + c.cod + '</strong></td><td>' + c.data + '</td><td>' + scapaHTML(c.nume) + '</td><td class="text-dreapta tabular"><strong>' + formatRON(c.total) + '</strong></td><td><select onchange="schimbaStatusComanda(' + c.id + ', this.value)">' + opts + '</select></td><td><button class="btn btn-secundar btn-mic" onclick="deschideFactura(' + c.id + ')">Factură</button></td></tr>';
      }).join('') || '<tr><td colspan="6" class="text-centru text-mic">Nicio comandă găsită.</td></tr>';
    }

    function schimbaStatusComanda(id, nou) {
      var c = null;
      for (var i = 0; i < comenzi.length; i++) if (comenzi[i].id === id) c = comenzi[i];
      if (!c) return;
      var vechi = c.status;

      if (nou === 'Anulată' && vechi !== 'Anulată') {
        c.items.forEach(function (it) { var p = gasesteProdus(it.id); if (p) p.stoc += it.cantitate; });
        arataToast(c.cod + ' anulată — stoc restituit.');
      } else if (vechi === 'Anulată' && nou !== 'Anulată') {
        for (var j = 0; j < c.items.length; j++) {
          var p = gasesteProdus(c.items[j].id);
          if (!p || p.stoc < c.items[j].cantitate) { arataToast('Stoc insuficient pentru reactivare.'); deseneazaAdminComenzi(); return; }
        }
        c.items.forEach(function (it) { var pr = gasesteProdus(it.id); if (pr) pr.stoc -= it.cantitate; });
        arataToast(c.cod + ' reactivată — stoc scăzut.');
      }
      c.status = nou;
      salveazaDate();
      deseneazaAdminComenzi();
      deseneazaAdminSumar();
    }

    function deseneazaAdminProduse() {
      var sel = document.getElementById('admin-filtru-cat');
      if (!sel.innerHTML) {
        sel.innerHTML = '<option value="Toate">Toate categoriile</option>' + CATEGORII.map(function (c) { return '<option value="' + c + '">' + c + '</option>'; }).join('');
        document.getElementById('mp-categorie').innerHTML = CATEGORII.map(function (c) { return '<option value="' + c + '">' + c + '</option>'; }).join('');
      }
      var q = document.getElementById('admin-cauta-produs').value.trim().toLowerCase();
      var cat = sel.value || 'Toate';
      var lista = produse.filter(function (p) {
        if (cat !== 'Toate' && p.categorie !== cat) return false;
        if (q && (p.nume + ' ' + p.sku + ' ' + p.brand).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      document.getElementById('tabel-admin-produse').innerHTML = lista.map(function (p) {
        var b = p.stoc === 0 ? 'b-danger' : p.stoc <= 3 ? 'b-warn' : 'b-ok';
        return '<tr><td>' + scapaHTML(p.sku) + '</td><td><strong>' + scapaHTML(p.nume) + '</strong></td><td>' + scapaHTML(p.categorie) + '</td><td class="text-dreapta tabular">' + formatRON(p.pret) + '</td><td class="text-centru"><span class="badge ' + b + ' tabular">' + p.stoc + '</span></td><td><button class="btn btn-secundar btn-mic" onclick="deschideModalProdus(' + p.id + ')">Editează</button> <button class="btn btn-pericol btn-mic" onclick="stergeProdus(' + p.id + ')">Șterge</button></td></tr>';
      }).join('');
    }

    function deschideModalProdus(id) {
      document.getElementById('form-produs').reset();
      document.getElementById('mp-id').value = id || '';
      document.getElementById('titlu-modal-produs').textContent = id ? 'Editează produs' : 'Adaugă produs nou';
      if (id) {
        var p = gasesteProdus(id);
        if (p) {
          document.getElementById('mp-sku').value = p.sku;
          document.getElementById('mp-brand').value = p.brand;
          document.getElementById('mp-nume').value = p.nume;
          document.getElementById('mp-categorie').value = p.categorie;
          document.getElementById('mp-garantie').value = p.garantie;
          document.getElementById('mp-pret').value = p.pret;
          document.getElementById('mp-pret-vechi').value = p.pretVechi || '';
          document.getElementById('mp-stoc').value = p.stoc;
          document.getElementById('mp-specs').value = p.specs;
        }
      }
      deschideModal('modal-produs');
    }

    function salveazaProdus(e) {
      e.preventDefault();
      var id = document.getElementById('mp-id').value;
      var date = {
        sku: document.getElementById('mp-sku').value.trim().toUpperCase(),
        brand: document.getElementById('mp-brand').value.trim(),
        nume: document.getElementById('mp-nume').value.trim(),
        categorie: document.getElementById('mp-categorie').value,
        garantie: document.getElementById('mp-garantie').value.trim(),
        pret: Number(document.getElementById('mp-pret').value),
        pretVechi: Number(document.getElementById('mp-pret-vechi').value || 0),
        stoc: Number(document.getElementById('mp-stoc').value),
        specs: document.getElementById('mp-specs').value.trim()
      };
      if (id) {
        var p = gasesteProdus(Number(id));
        if (p) Object.assign(p, date);
        arataToast('Produs actualizat.');
      } else {
        produse.unshift(Object.assign({ id: Date.now(), popularitate: 80, imagineProdus: '' }, date));
        arataToast('Produs adăugat.');
      }
      salveazaDate();
      inchideModal('modal-produs');
      deseneazaAdminProduse();
      deseneazaProduse();
    }

    function stergeProdus(id) {
      if (!confirm('Sigur vrei să ștergi acest produs?')) return;
      produse = produse.filter(function (p) { return p.id !== id; });
      salveazaDate();
      deseneazaAdminProduse();
      deseneazaProduse();
      arataToast('Produs șters.');
    }

    function deseneazaAdminUtilizatori() {
      document.getElementById('tabel-admin-utilizatori').innerHTML = utilizatori.map(function (u) {
        var nr = 0, tot = 0;
        comenzi.forEach(function (c) {
          if (c.userId === u.id || c.email.toLowerCase() === u.email.toLowerCase()) {
            nr++;
            if (c.status !== 'Anulată') tot += c.total;
          }
        });
        return '<tr><td><strong>' + scapaHTML(u.nume) + '</strong></td><td>' + scapaHTML(u.email) + '</td><td>' + scapaHTML(u.telefon || '-') + '</td><td><span class="badge ' + (u.rol === 'admin' ? 'b-info' : 'b-neutru') + '">' + u.rol + '</span></td><td class="text-centru tabular">' + nr + '</td><td class="text-dreapta tabular"><strong>' + formatRON(tot) + '</strong></td></tr>';
      }).join('');
    }

    function salveazaNumeAdmin(e) {
      e.preventDefault();
      var u = utilizatorCurent();
      u.nume = document.getElementById('admin-nume-input').value.trim();
      salveazaDate();
      actualizeazaHeader();
      document.getElementById('mesaj-profil-admin').innerHTML = '<div class="alerta alerta-ok">Numele a fost actualizat.</div>';
      arataToast('Nume admin salvat.');
    }

    function genereazaSQL() {
      var esc = function (s) { return String(s || '').replace(/'/g, "''"); };
      var sql = '-- PiesePC — Schema & Date MySQL / MariaDB\n\n';
      sql += 'CREATE TABLE utilizatori (\n  id INT PRIMARY KEY,\n  nume VARCHAR(120) NOT NULL,\n  email VARCHAR(120) UNIQUE NOT NULL,\n  telefon VARCHAR(30),\n  parola_hash VARCHAR(255) NOT NULL,\n  rol ENUM(\'admin\',\'client\') DEFAULT \'client\'\n);\n\n';
      sql += 'CREATE TABLE produse (\n  id INT PRIMARY KEY,\n  sku VARCHAR(30) UNIQUE NOT NULL,\n  nume VARCHAR(160) NOT NULL,\n  brand VARCHAR(60),\n  categorie VARCHAR(60),\n  pret DECIMAL(10,2) NOT NULL,\n  stoc INT NOT NULL DEFAULT 0\n);\n\n';
      sql += 'CREATE TABLE comenzi (\n  id INT PRIMARY KEY,\n  cod VARCHAR(25) UNIQUE NOT NULL,\n  utilizator_id INT NULL,\n  data_comanda DATE NOT NULL,\n  status VARCHAR(30) NOT NULL,\n  total DECIMAL(10,2) NOT NULL,\n  FOREIGN KEY (utilizator_id) REFERENCES utilizatori(id)\n);\n\n';
      sql += 'CREATE TABLE comanda_produse (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  comanda_id INT NOT NULL,\n  produs_id INT NOT NULL,\n  cantitate INT NOT NULL,\n  pret_unitar DECIMAL(10,2) NOT NULL,\n  FOREIGN KEY (comanda_id) REFERENCES comenzi(id),\n  FOREIGN KEY (produs_id) REFERENCES produse(id)\n);\n\n';
      utilizatori.forEach(function (u) { sql += "INSERT INTO utilizatori VALUES (" + u.id + ", '" + esc(u.nume) + "', '" + esc(u.email) + "', '" + esc(u.telefon) + "', 'HASH_PAROLA', '" + u.rol + "');\n"; });
      sql += '\n';
      produse.forEach(function (p) { sql += "INSERT INTO produse VALUES (" + p.id + ", '" + esc(p.sku) + "', '" + esc(p.nume) + "', '" + esc(p.brand) + "', '" + esc(p.categorie) + "', " + p.pret + ", " + p.stoc + ");\n"; });
      sql += '\n';
      comenzi.forEach(function (c) {
        sql += "INSERT INTO comenzi VALUES (" + c.id + ", '" + esc(c.cod) + "', " + (c.userId || 'NULL') + ", '" + c.data + "', '" + esc(c.status) + "', " + c.total + ");\n";
        c.items.forEach(function (it) { sql += "INSERT INTO comanda_produse (comanda_id, produs_id, cantitate, pret_unitar) VALUES (" + c.id + ", " + it.id + ", " + it.cantitate + ", " + it.pret + ");\n"; });
      });
      return sql;
    }

    function copiazaSQL() {
      var ta = document.createElement('textarea');
      ta.value = genereazaSQL();
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      arataToast('Scriptul SQL a fost copiat!');
    }

    function descarcaFisier(nume, continut, tip) {
      var blob = new Blob([continut], { type: tip });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = nume;
      a.click();
      URL.revokeObjectURL(url);
      arataToast('Descărcat: ' + nume);
    }

    /* ======================================================================
       11. INIȚIALIZARE
       ====================================================================== */
    window.addEventListener('hashchange', function () {
      var h = window.location.hash.replace('#', '') || 'magazin';
      arataPagina(h);
    });

    window.addEventListener('DOMContentLoaded', function () {
      var temaSalvata = localStorage.getItem('piesepc_tema') === 'dark' ? 'dark' : 'light';
      aplicaTema(temaSalvata, false);
      incarcaDate();
      actualizeazaHeader();
      actualizeazaContorCos(false);
      deseneazaCategorii();
      var h = window.location.hash.replace('#', '') || 'magazin';
      arataPagina(h);
    });