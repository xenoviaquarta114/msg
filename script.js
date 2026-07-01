const messages = [
    {
        gif: "https://worker.z.tools/api/proxy/media/VVWdkoZcf3_FEJBb-il3TpjrSnUS64pkn2OPWSrKLMZ5JaN7_er1gIVes_rvzvn-BSUY2KQl9-tvgUZwiytiQlkBdVl7-z5R2ACvn5tmPxe4Iu-6J7EGuCsRKMfXGs0SN2lgKwAVr2xGfgHGUj4X0T2umx0eBvG78iy3FWMAAxDOLAZCF-o",
        text: "Hello Gaby,\nGimana kabar kamu?"
    },
    {
        gif: "https://worker.z.tools/api/proxy/media/cMGSqQXFW7wq0ruKqlvqdmJarZo4bT18ubx5Rp1V2x_MW-yrKRW_DUZOiwYWyIhnOcVeNlDew5kKkGOPHXYYE2bKssmjMmvZVAT3FROM5ihzYBF7GJUiryzCnBT1PnFgz4-q9xbISvHzdDpInTtMtBRwx_eWvVcvjVZgxc-a_9FHVMakDGs",
        text: "Sudah hampir setahun. Aku mau minta maaf banget atas segala hal yang terjadi, dan aku sadar atas kesalahanku."
    },
    {
        gif: "https://worker.z.tools/api/proxy/media/ngO8RgAxam0xZSRdlIVMuTR24Zvo7gXqvJbf7yvf01oPPpW2V0kb7116S9TWMuMxgvRGmF6DEYHpM0YRmS5Ix5MDODTrsn2z7K7WBwNz0l-qWnpj__1d0sBNpFbllEEEENeW6EbogsSYFVOghmGOSErpf9QJdNenx_r4dCZaktMe2-FCZt0",
        text: "Maaf karena tiba-tiba muncul kembali sekarang. Aku cuma masih merasa khawatir dan nggak pernah tenang selama ini."
    },
    {
        gif: "https://worker.z.tools/api/proxy/media/NIlh5cgeHMmF3XAMmJrDI2cmGPesvpDdO3GLXMbd4GhA9SSwH6Hsh2_rtsiuXCENDkINONk5gO3pRgfr0mEz5A0YNoTUXdPWCD0M04gPzYV201ZXxomIEUVwb_FngUZgaHIuEuznUuopJq8DNFfvdYROAj-hNvW3JiL2L7MgkqNsaMtZ-8U",
        text: "Aku pengen kasih tau kamu apa yang sebenarnya terjadi. Aku enggak berharap kamu bisa maafin aku."
    },
    {
        gif: "https://worker.z.tools/api/proxy/media/wjMJb3w4lWy9llLIWCOarUzZvMM-GtfJ3JUZctzSUsVsV7kbiZweOyBu_4EABaoPzPAQXe_QdLkEnhLw_n__V4rVKnyz3J9MOf8sP_p638Ku3j1xzIbroNY_znDxJude2im_eN8W_vLPyqNOaVFBv76QFDbiiY0cV7w9yfucLuUu4VwxO7w",
        text: "Tapi aku cuma pengen bisa kasih tau sejujurnya semuanya biar aku bisa menyelesaikan penyesalanku."
    },
    {
        gif: "https://worker.z.tools/api/proxy/media/TBqLzQNiiyNsBC6u4pfFOl-J9iX5nObpn41f7SVGFdva-VPfadticM-MPU0LJcIV8rMtiekWDwsx29Lj02G7G7OHVKtMjsLdop7mnWyBG-NYYLK3f8JMmuj24RxjmttxK5hk4OMg1CfdIz54Q0v-fkp2MR2x0VNiygag7FqyJEqwvigXziY",
        text: "Aku juga pengen tau banget kabar kamu gimana, dan apa aja yang udah terjadi sejauh ini."
    },
    {
        gif: "https://worker.z.tools/api/proxy/media/j-v6OOi_5ztFouGY4PlN76r94QwzTNHk8OTuIL86hygTjE5cinIzbxKFD47zkHD971bmEyla4o7g1etcMWAcKjmReHrrh_Ic5PSToYB2LZjVQmAKee_3JILvfIUNKrGnPrrCiicqrr1aPlJtqcNzC2kdFRNekP2ohC0Bi79dMMCNtYzOANw",
        text: "Tentang apa aja pencapaian kamu, kondisi kamu sekarang, gimana rencana masa depan kamu, dan banyak hal lainnya."
    },
    {
        gif: "https://worker.z.tools/api/proxy/media/CLXrw28XEpj4dCgvTU9OgWEm2ZDMoPg7LUMe47W6UH5pekCAdnEl1qJI2ecd31JviqUDEPHSKft_uth7y6rkCJJd_Sr5tCJhmGyQxsROUDXJIKRHA5VZqYcpf9ig7VhWwvSodLL-V0YKx2IuXnBjPHtK6PkwuBtFKkbityZ3ipmTlk_75eo",
        text: "Kalau memang kamu pengen tau apa yang sebenarnya terjadi, hubungi aku ke contact di halaman selanjutnya ya."
    },
    {
        topText: "CONTACT ME",
        gif: "https://raw.githubusercontent.com/xenoviaquarta114/msg/2433efe85d7b385690f79b4347da75fcd44c0914/qr.svg",
        text: "Makasih dan aku minta maaf banget untuk semuanya.\n-Felix"
    }
];

let currentPage = 0;
let isClickable = false; // Flag untuk mencegah misclick

const envelopeView = document.getElementById('envelope-view');
const letterView = document.getElementById('letter-view');
const envelopeWrapper = document.querySelector('.envelope-wrapper');

const topTextElement = document.getElementById('top-text');
const gifElement = document.getElementById('message-gif');
const videoElement = document.getElementById('message-video');
const textElement = document.getElementById('message-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function openEnvelope() {
    // Start flap animation
    envelopeWrapper.classList.add('open');
    
    // Fade out text immediately
    document.querySelector('.title').classList.add('fade-out');
    document.querySelector('.instruction').classList.add('fade-out');
    
    // After a short delay, transition to the letter view
    setTimeout(() => {
        envelopeView.classList.remove('active');
        letterView.classList.add('active');
        updatePage(true); // Kirim flag true untuk delay pembukaan pertama
    }, 1000);
}

function updatePage(isFirstOpen = false) {
    isClickable = false; // Matikan klik saat transisi
    
    // Fade out text immediately
    topTextElement.classList.add('fade-out');
    gifElement.classList.add('fade-out');
    videoElement.classList.add('fade-out');
    textElement.classList.add('fade-out');

    setTimeout(() => {
        const mediaUrl = messages[currentPage].gif;
        const isVideo = mediaUrl.match(/\.(webm|mp4)$/i) || mediaUrl.includes('worker.z.tools');

        if (isVideo) {
            gifElement.classList.add('hidden');
            videoElement.classList.remove('hidden');
            videoElement.src = mediaUrl;
        } else {
            videoElement.classList.add('hidden');
            gifElement.classList.remove('hidden');
            gifElement.src = mediaUrl;
        }

        // Update content
        textElement.innerText = messages[currentPage].text;
        
        if (messages[currentPage].topText) {
            topTextElement.innerText = messages[currentPage].topText;
            topTextElement.classList.remove('hidden');
        } else {
            topTextElement.classList.add('hidden');
        }

        // Fade in
        topTextElement.classList.remove('fade-out');
        gifElement.classList.remove('fade-out');
        videoElement.classList.remove('fade-out');
        textElement.classList.remove('fade-out');

        // Manage buttons
        if (currentPage === 0) {
            prevBtn.classList.add('hidden');
        } else {
            prevBtn.classList.remove('hidden');
        }

        if (currentPage === messages.length - 1) {
            nextBtn.classList.add('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            nextBtn.innerText = 'Next Page';
        }
        
        // Aktifkan klik kembali setelah delay (lebih lama jika baru pertama buka)
        setTimeout(() => {
            isClickable = true;
        }, isFirstOpen ? 1500 : 300); 
    }, 400); // Wait for fade out
}

function nextPage() {
    if (!isClickable) return;
    if (currentPage < messages.length - 1) {
        currentPage++;
        updatePage();
    }
}

function prevPage() {
    if (!isClickable) return;
    if (currentPage > 0) {
        currentPage--;
        updatePage();
    }
}

function handleCanvasClick(event) {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    
    // Jika klik di sebelah kiri (kurang dari setengah lebar canvas)
    if (clickX < rect.width / 2) {
        prevPage();
    } else {
        // Jika klik di sebelah kanan
        nextPage();
    }
}
