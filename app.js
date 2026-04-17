document.addEventListener('DOMContentLoaded', () => {
    // Inject Mock Data if empty
    if (!localStorage.getItem('reports')) {
        const mockData = [
            {
                id: 'AD202403300001',
                name: 'Budi Santoso',
                contact: 'budi@example.com',
                category: 'Infrastruktur',
                location: 'Jl. Merdeka No. 12',
                description: 'Lubang jalan yang cukup dalam di depan toko kelontong.',
                status: 'Selesai',
                date: '25 Maret 2024'
            },
            {
                id: 'AD202403300002',
                name: 'Lestari Putri',
                contact: '081234567890',
                category: 'Layanan Publik',
                location: 'Kantor Kelurahan Sukamaju',
                description: 'Antrian layanan terlalu lama dan petugas tidak ada di tempat.',
                status: 'Diproses',
                date: '28 Maret 2024'
            }
        ];
        localStorage.setItem('reports', JSON.stringify(mockData));
    }

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('open');
        });
    }

    // Form Submission Logic
    const complaintForm = document.getElementById('complaintForm');
    
    if (complaintForm) {
        complaintForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = {
                id: 'AD' + Date.now().toString().slice(-8),
                name: document.getElementById('fullName').value,
                contact: document.getElementById('contact').value,
                category: document.getElementById('category').value,
                location: document.getElementById('location').value,
                description: document.getElementById('description').value,
                status: 'Menunggu Verifikasi',
                date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
            };

            // Save to LocalStorage (Mock Database)
            const reports = JSON.parse(localStorage.getItem('reports') || '[]');
            reports.push(formData);
            localStorage.setItem('reports', JSON.stringify(reports));

            // Show Success Message
            alert(`Laporan Berhasil Terkirim!\n\nID Lacak Anda: ${formData.id}\n\nHarap simpan ID ini untuk mengecek status laporan Anda secara berkala.`);
            
            // Reset form
            complaintForm.reset();
            
            // Scroll to tracking section
            document.getElementById('tracking').scrollIntoView({ behavior: 'smooth' });
            document.getElementById('trackingId').value = formData.id;
        });
    }

    // Tracking Logic
    const trackBtn = document.getElementById('trackBtn');
    const trackingResult = document.getElementById('trackingResult');

    if (trackBtn) {
        trackBtn.addEventListener('click', () => {
            const idToSearch = document.getElementById('trackingId').value.trim().toUpperCase();
            
            if (!idToSearch) {
                alert('Nama ID tidak boleh kosong.');
                return;
            }

            const reports = JSON.parse(localStorage.getItem('reports') || '[]');
            const foundReport = reports.find(r => r.id === idToSearch);

            if (foundReport) {
                displayReport(foundReport);
            } else {
                trackingResult.innerHTML = `
                    <div style="text-align: center; color: var(--error);">
                        <p>ID Laporan "${idToSearch}" tidak ditemukan.</p>
                        <p>Pastikan ID yang Anda masukkan sudah benar.</p>
                    </div>
                `;
                trackingResult.classList.remove('hidden');
            }
        });
    }

    function displayReport(report) {
        trackingResult.innerHTML = `
            <div class="result-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1.5rem; border-bottom: 2px solid #f1f5f9; padding-bottom: 1rem;">
                <div>
                    <h3 style="color: var(--primary-dark); font-size: 1.25rem;">ID Laporan: ${report.id}</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Dibuat pada: ${report.date}</p>
                </div>
                <span style="background: ${getStatusColor(report.status)}; color: white; padding: 0.4rem 1rem; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">
                    ${report.status}
                </span>
            </div>
            <div class="result-body" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                    <strong style="display: block; font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Pelapor</strong>
                    <p>${report.name}</p>
                </div>
                <div>
                    <strong style="display: block; font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Kategori</strong>
                    <p>${report.category}</p>
                </div>
                <div style="grid-column: span 2;">
                    <strong style="display: block; font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Lokasi</strong>
                    <p>${report.location}</p>
                </div>
                <div style="grid-column: span 2;">
                    <strong style="display: block; font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Isi Laporan</strong>
                    <p style="white-space: pre-line;">${report.description}</p>
                </div>
            </div>
            <div style="margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid #f1f5f9;">
                <p style="font-size: 0.9rem; color: var(--text-muted); font-style: italic;">Note: Tim kami akan menghubungi Anda melalui ${report.contact} jika diperlukan informasi lebih lanjut.</p>
            </div>
        `;
        trackingResult.classList.remove('hidden');
    }

    function getStatusColor(status) {
        switch(status) {
            case 'Menunggu Verifikasi': return '#94a3b8';
            case 'Diproses': return '#3b82f6';
            case 'Diteruskan': return '#f59e0b';
            case 'Selesai': return '#10b981';
            default: return '#64748b';
        }
    }
});
