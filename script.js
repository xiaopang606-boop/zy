// 导航栏滚动效果
const nav = document.querySelector('.main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 移动端导航菜单
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
});

// 点击导航链接后关闭移动菜单
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks?.classList.remove('open');
        navToggle?.classList.remove('active');
    });
});

// 当前区块高亮
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function highlightNav() {
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${sectionId}`) {
                    item.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNav);
window.addEventListener('load', highlightNav);

// 作品音频播放（将音乐文件放入 works 文件夹，修改 data-audio 路径）
let currentAudio = null;
let currentBtn = null;
document.querySelectorAll('.play-btn[data-audio]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentBtn === btn) {
            if (currentAudio.paused) {
                currentAudio.play();
                btn.textContent = '❚❚';
            } else {
                currentAudio.pause();
                btn.textContent = '▶';
            }
            return;
        }
        document.querySelectorAll('.play-btn').forEach(b => { b.textContent = '▶'; });
        if (currentAudio) currentAudio.pause();
        currentAudio = new Audio(btn.getAttribute('data-audio'));
        currentBtn = btn;
        currentAudio.play().catch(() => {});
        btn.textContent = '❚❚';
        currentAudio.onended = () => { btn.textContent = '▶'; currentBtn = null; };
    });
});
