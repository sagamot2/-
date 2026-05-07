const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const mainCard = document.getElementById('mainCard');

const moveButton = () => {
    const safeMargin = 30;
    const maxX = window.innerWidth - noBtn.offsetWidth - safeMargin;
    const maxY = window.innerHeight - noBtn.offsetHeight - safeMargin;
    
    const x = Math.max(safeMargin, Math.random() * maxX);
    const y = Math.max(safeMargin, Math.random() * maxY);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
};

noBtn.addEventListener('mouseover', moveButton);

noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); 
    moveButton();
});

yesBtn.addEventListener('click', () => {
    // เปลี่ยนเนื้อหาข้างในเป็นรูป pang.png พร้อมจัดสไตล์ให้เป็นวงกลมสวยๆ
    mainCard.innerHTML = `
        <div class="gif-container">
            <img src="pang.png" alt="แป้งคนสวย" style="width: 180px; height: 180px; object-fit: cover; border-radius: 50%; border: 4px solid white; box-shadow: 0 8px 20px rgba(0,0,0,0.15);">
        </div>
        <h1 style="color: #ff4757; font-size: 1.8rem; margin-bottom: 10px; text-shadow: none;">เย้! แป้งหายงอนแล้ว 🎉</h1>
        <p style="color: #2f3542; font-size: 1.1rem; margin-bottom: 0;">ขอบคุณที่ให้อภัยเค้านะอ้วงงง<br>รักแป้งที่สุดในโลกเลยยยย จุ๊บๆ 😘</p>
    `;
    
    createConfetti();
});

function createConfetti() {
    const colors = ['#ff4757', '#2ed573', '#1e90ff', '#ffa502', '#ff6b81'];
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = -10 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}