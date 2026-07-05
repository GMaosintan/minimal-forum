// ===== 状态管理 =====
const state = {
    currentUser: JSON.parse(localStorage.getItem('currentUser')) || null,
    users: JSON.parse(localStorage.getItem('users')) || [],
    posts: JSON.parse(localStorage.getItem('posts')) || [],
    mcBindings: JSON.parse(localStorage.getItem('mcBindings')) || {},
    currentFilter: 'all',
    currentPage: 'home'
};

// ===== 初始化演示数据 =====
function initDemoData() {
    if (state.posts.length === 0) {
        const demoPosts = [
            {
                id: 1,
                title: '如何构建高性能的前端应用？',
                content: '在现代Web开发中，性能优化是一个永恒的话题。本文将探讨几种提升前端性能的关键策略，包括代码分割、懒加载、缓存优化以及CDN的使用。\n\n首先，代码分割是减少初始加载时间的重要手段。通过将代码拆分成多个小块，用户只需要下载当前页面所需的代码。\n\n其次，图片和资源的懒加载可以显著减少初始页面加载的大小。当用户滚动到相应位置时再加载资源。\n\n最后，合理的缓存策略可以减少网络请求，提升用户体验。',
                author: '张明',
                authorId: 'demo1',
                mcName: 'Steve_Build',
                roles: ['admin', 'contributor'],
                category: 'tech',
                time: Date.now() - 3600000 * 2,
                views: 2341,
                likes: 156,
                comments: [
                    { id: 1, author: '李华', content: '非常实用的文章，感谢分享！', time: Date.now() - 1800000 },
                    { id: 2, author: '王芳', content: '代码分割这部分讲得很好，学到了。', time: Date.now() - 900000 }
                ]
            },
            {
                id: 2,
                title: 'Remote Work 一周年感悟',
                content: '从去年开始远程工作已经整整一年了，想分享一下这一年来的心路历程和一些经验。\n\n刚开始远程工作时，最大的挑战是如何保持高效的工作状态。没有了办公室的约束，自律变得尤为重要。\n\n我总结了几点经验：\n1. 固定的工作空间\n2. 明确的工作时间安排\n3. 定期的视频会议保持沟通\n4. 适当的休息和运动\n\n远程工作虽然自由，但也需要更强的自我管理能力。',
                author: '陈静',
                authorId: 'demo2',
                category: 'life',
                time: Date.now() - 3600000 * 5,
                views: 1892,
                likes: 234,
                comments: [
                    { id: 1, author: '刘洋', content: '同感！固定工作空间真的很重要。', time: Date.now() - 3600000 }
                ]
            },
            {
                id: 3,
                title: '极简设计的美学原则',
                content: '极简主义设计不仅仅是"少即是多"，更是一种对本质的追求。\n\n在界面设计中，极简意味着：\n- 去除多余的装饰\n- 突出核心内容\n- 建立清晰的视觉层次\n- 使用留白创造呼吸感\n\n好的极简设计应该让用户一眼就能找到重点，而不是感到空洞。',
                author: '赵设计',
                authorId: 'demo3',
                mcName: 'PixelArt',
                roles: ['premium', 'contributor'],
                category: 'creative',
                time: Date.now() - 3600000 * 8,
                views: 3456,
                likes: 445,
                comments: []
            },
            {
                id: 4,
                title: '2024年前端技术趋势展望',
                content: '新的一年即将到来，让我们来看看前端领域有哪些值得关注的趋势。\n\n1. AI辅助编程工具的普及\n2. WebAssembly的更多应用场景\n3. 边缘计算的兴起\n4. 微前端架构的成熟\n5. 更强的类型安全性\n\n技术总是在不断演进，保持学习的心态是最重要的。',
                author: '周开发',
                authorId: 'demo4',
                mcName: 'Redstone_Pro',
                roles: ['serverAdmin'],
                category: 'tech',
                time: Date.now() - 3600000 * 12,
                views: 5678,
                likes: 678,
                comments: [
                    { id: 1, author: '吴测试', content: '期待WebAssembly的更多应用！', time: Date.now() - 3600000 * 2 }
                ]
            },
            {
                id: 5,
                title: '周末的咖啡馆时光',
                content: '周末最喜欢的事情就是找一家安静的咖啡馆，带上一本书，度过一个悠闲的下午。\n\n今天发现了一家新开的小店，环境很棒，咖啡也不错。推荐给喜欢安静的朋友们。\n\n有时候慢下来，反而能发现生活中更多的美好。',
                author: '林小美',
                authorId: 'demo5',
                category: 'life',
                time: Date.now() - 3600000 * 24,
                views: 1234,
                likes: 321,
                comments: []
            }
        ];
        state.posts = demoPosts;
        savePosts();
    }
}

function savePosts() {
    localStorage.setItem('posts', JSON.stringify(state.posts));
}

function saveUsers() {
    localStorage.setItem('users', JSON.stringify(state.users));
}

function saveCurrentUser() {
    localStorage.setItem('currentUser', JSON.stringify(state.currentUser));
}

function saveMcBindings() {
    localStorage.setItem('mcBindings', JSON.stringify(state.mcBindings));
}

// ===== MC 用户名验证规则 =====
function validateMcUsername(name) {
    const trimmed = name.trim();
    // Minecraft Java 版用户名：3-16位，仅允许字母、数字、下划线
    if (!/^[a-zA-Z0-9_]{3,16}$/.test(trimmed)) {
        return { valid: false, error: '用户名须为3-16位，仅支持英文字母、数字和下划线' };
    }
    // 检查是否已被其他人绑定
    for (const [email, binding] of Object.entries(state.mcBindings)) {
        if (binding.username === trimmed && email !== state.currentUser.email) {
            return { valid: false, error: '该 Minecraft 用户名已被其他用户绑定' };
        }
    }
    return { valid: true, name: trimmed };
}

// ===== 粒子背景动画 =====
class ParticleBackground {
    constructor() {
        this.canvas = document.getElementById('bgCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();
        this.init();
        this.animate();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        const count = Math.min(Math.floor(window.innerWidth / 15), 100);
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                radius: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
            this.ctx.fill();

            // 连线
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - dist / 150)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ===== Toast 通知系统 =====
function showToast({ title, message, type = 'info', duration = 3000 }) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8l3 3 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        error: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 8l-4 4m0-4l4 4m4-8l-4 4m0 0l4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        warning: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 6v4M8 12h.01M7.073 2.56l-5.8 10A1.333 1.333 0 002.467 14.667h11.066a1.333 1.333 0 001.194-2.107l-5.8-10a1.333 1.333 0 00-2.334 0z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        info: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 7.333v4M8 4.667h.007M8 14.667A6.667 6.667 0 118 1.333a6.667 6.667 0 010 13.334z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    };

    toast.innerHTML = `
        <div class="toast-icon">${icons[type]}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            ${message ? `<div class="toast-message">${message}</div>` : ''}
        </div>
        <button class="toast-close">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M10.5 3.5L3.5 10.5M3.5 3.5l7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
        </button>
    `;

    toast.querySelector('.toast-close').addEventListener('click', () => hideToast(toast));
    container.appendChild(toast);

    if (duration > 0) {
        setTimeout(() => hideToast(toast), duration);
    }
}

function hideToast(toast) {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 300);
}

// ===== 数字动画 =====
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number');
    numbers.forEach(el => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const start = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);
            el.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    });
}

// ===== 页面路由 =====
function navigateTo(page) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // 显示目标页面
    const target = document.getElementById(`page-${page}`);
    if (target) {
        target.classList.add('active');
        state.currentPage = page;
    }

    // 更新导航状态
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 特殊页面处理
    if (page === 'home') {
        setTimeout(animateNumbers, 300);
        renderPosts();
    }

    // 更新导航栏显示
    updateNavAuth();
}

// ===== 更新导航栏认证状态 =====
function updateNavAuth() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userMenu = document.getElementById('userMenu');
    const userAvatar = document.getElementById('userAvatar');

    if (state.currentUser) {
        loginBtn.classList.add('hidden');
        registerBtn.classList.add('hidden');
        userMenu.classList.remove('hidden');
        userAvatar.textContent = state.currentUser.username.charAt(0).toUpperCase();
    } else {
        loginBtn.classList.remove('hidden');
        registerBtn.classList.remove('hidden');
        userMenu.classList.add('hidden');
    }
}

// ===== 时间格式化 =====
function formatTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return new Date(timestamp).toLocaleDateString('zh-CN');
}

// ===== 渲染帖子列表 =====
function renderPosts() {
    const container = document.getElementById('postsList');
    let posts = [...state.posts];

    // 应用过滤器
    if (state.currentFilter !== 'all') {
        if (state.currentFilter === 'hot') {
            posts.sort((a, b) => b.views - a.views);
        } else {
            posts = posts.filter(p => p.category === state.currentFilter);
        }
    } else {
        posts.sort((a, b) => b.time - a.time);
    }

    if (posts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="2"/>
                    <path d="M20 32h24M32 20v24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <h3>暂无帖子</h3>
                <p>成为第一个发布帖子的人吧！</p>
            </div>
        `;
        return;
    }

    container.innerHTML = posts.map((post, index) => {
        const badgesHtml = renderBadges(post.mcName, post.roles);
        return `
        <article class="post-card" data-post-id="${post.id}" style="animation-delay: ${index * 0.1}s">
            <div class="post-header">
                <div class="post-avatar">${post.author.charAt(0)}</div>
                <div class="post-meta">
                    <div class="post-author">${post.author}${badgesHtml}</div>
                    <div class="post-time">${formatTime(post.time)}</div>
                </div>
                <span class="post-category ${post.category}">${getCategoryName(post.category)}</span>
            </div>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-excerpt">${post.content}</p>
            <div class="post-footer">
                <span class="post-stat">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 3.5c-3.5-3.5-8.5 1.5-3.5 6.5L8 13.5l3.5-3.5c5-5 0-10-3.5-6.5z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    ${post.likes}
                </span>
                <span class="post-stat">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M14 10a1.333 1.333 0 01-1.333 1.333H4.667L2 14V3.333A1.333 1.333 0 013.333 2h9.334A1.333 1.333 0 0114 3.333V10z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    ${post.comments.length}
                </span>
                <span class="post-stat">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 3.333A6.667 6.667 0 1014.667 10 6.667 6.667 0 008 3.333zM8 5.333v4l2.667 1.333" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    ${post.views}
                </span>
            </div>
        </article>
        `;
    }).join('');

    // 绑定点击事件
    container.querySelectorAll('.post-card').forEach(card => {
        card.addEventListener('click', () => {
            const postId = parseInt(card.dataset.postId);
            showPostDetail(postId);
        });
    });
}

function getCategoryName(category) {
    const names = { tech: '技术', life: '生活', creative: '创意', other: '其他' };
    return names[category] || category;
}

// ===== 显示帖子详情 =====
function showPostDetail(postId, isRefresh = false) {
    const post = state.posts.find(p => p.id === postId);
    if (!post) return;

    // 仅首次进入增加浏览量，评论刷新不增加
    if (!isRefresh) {
        post.views++;
        savePosts();
    }

    const detailContainer = document.getElementById('postDetail');
    const postBadges = renderBadges(post.mcName, post.roles);
    const commentsHtml = post.comments.length > 0 ? post.comments.map(c => {
        const cBadges = renderBadges(c.mcName, c.roles);
        return `
                    <div class="comment-item">
                        <div class="comment-header">
                            <div class="post-avatar">${c.author.charAt(0)}</div>
                            <div>
                                <div class="post-author">${c.author}${cBadges}</div>
                                <div class="post-time">${formatTime(c.time)}</div>
                            </div>
                        </div>
                        <div class="comment-content">${c.content}</div>
                    </div>
                `;
    }).join('') : '<p style="color: var(--text-muted); text-align: center; padding: 20px;">暂无评论，来发表第一条评论吧！</p>';

    detailContainer.innerHTML = `
        <a href="#" class="back-btn" id="backToHome">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15.833 10H4.167M4.167 10l5.833 5.833M4.167 10l5.833-5.833" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            返回列表
        </a>
        <div class="post-detail-header">
            <h1 class="post-detail-title">${post.title}</h1>
            <div class="post-detail-meta">
                <div style="display: flex; align-items: center; gap: 12px;">
                    <div class="post-avatar">${post.author.charAt(0)}</div>
                    <div>
                        <div class="post-author">${post.author}${postBadges}</div>
                        <div class="post-time">${formatTime(post.time)}</div>
                    </div>
                </div>
                <span class="post-category ${post.category}">${getCategoryName(post.category)}</span>
            </div>
        </div>
        <div class="post-detail-content">
            ${post.content.split('\n').map(p => p.trim() ? `<p>${p}</p>` : '').join('')}
        </div>
        <div class="comments-section">
            <div class="comments-header">评论 (${post.comments.length})</div>
            <div class="comment-form">
                <div class="comment-input-wrapper">
                    <textarea placeholder="写下你的评论..." id="commentInput"></textarea>
                    <button class="btn btn-primary" id="submitComment" style="height: fit-content;">发送</button>
                </div>
            </div>
            <div class="comments-list">
                ${commentsHtml}
            </div>
        </div>
    `;

    // 绑定返回按钮
    document.getElementById('backToHome').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('home');
    });

    // 绑定评论提交
    document.getElementById('submitComment').addEventListener('click', () => {
        const input = document.getElementById('commentInput');
        const content = input.value.trim();

        if (!content) {
            showToast({ title: '请输入评论内容', type: 'warning' });
            return;
        }

        if (!state.currentUser) {
            showToast({ title: '请先登录', message: '登录后才能发表评论', type: 'warning' });
            navigateTo('login');
            return;
        }

        const comment = {
            id: Date.now(),
            author: state.currentUser.username,
            mcName: state.currentUser.mcName || null,
            roles: state.currentUser.roles || [],
            content: content,
            time: Date.now()
        };

        post.comments.push(comment);
        savePosts();
        input.value = '';
        showToast({ title: '评论发表成功', type: 'success' });
        showPostDetail(postId, true); // 刷新详情页，不增加浏览量
    });

    navigateTo('post');
}

// ===== 发布新帖 =====
function initNewPost() {
    const newPostBtn = document.getElementById('newPostBtn');
    const closeBtn = document.getElementById('closeNewPost');
    const cancelBtn = document.getElementById('cancelNewPost');
    const form = document.getElementById('newPostForm');

    newPostBtn.addEventListener('click', () => {
        if (!state.currentUser) {
            showToast({ title: '请先登录', message: '登录后才能发布帖子', type: 'warning' });
            navigateTo('login');
            return;
        }
        navigateTo('new-post');
    });

    closeBtn.addEventListener('click', () => navigateTo('home'));
    cancelBtn.addEventListener('click', () => navigateTo('home'));

    // 分类选择
    document.querySelectorAll('.category-option').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-option').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = form.querySelectorAll('input, textarea');
        const title = inputs[0].value.trim();
        const content = inputs[1].value.trim();
        const category = form.querySelector('.category-option.active')?.dataset.category || 'other';

        if (!title || !content) {
            showToast({ title: '请填写完整信息', type: 'warning' });
            return;
        }

        const newPost = {
            id: Date.now(),
            title: title,
            content: content,
            author: state.currentUser.username,
            authorId: state.currentUser.email,
            mcName: state.currentUser.mcName || null,
            roles: state.currentUser.roles || [],
            category: category,
            time: Date.now(),
            views: 0,
            likes: 0,
            comments: []
        };

        state.posts.unshift(newPost);
        savePosts();

        // 重置表单
        form.reset();
        document.querySelectorAll('.category-option').forEach(b => b.classList.remove('active'));
        document.querySelector('[data-category="tech"]').classList.add('active');

        showToast({ title: '发布成功', message: '你的帖子已发布到论坛', type: 'success' });
        navigateTo('home');
    });
}

// ===== 登录功能 =====
function initLogin() {
    const form = document.getElementById('loginForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.classList.add('loading');

        const inputs = form.querySelectorAll('input');
        const email = inputs[0].value.trim();
        const password = inputs[1].value;

        // 模拟API延迟
        setTimeout(() => {
            const user = state.users.find(u => u.email === email && u.password === password);

            if (user) {
                state.currentUser = { 
                    username: user.username, 
                    email: user.email,
                    registerTime: user.registerTime,
                    mcName: user.mcName || null,
                    roles: user.roles || []
                };
                // 确保 currentUser 有 registerTime
                if (!state.currentUser.registerTime) state.currentUser.registerTime = Date.now();
                saveCurrentUser();
                showToast({ title: '登录成功', message: `欢迎回来，${user.username}！`, type: 'success' });
                navigateTo('home');
                form.reset();
            } else {
                showToast({ title: '登录失败', message: '邮箱或密码错误', type: 'error' });
            }

            btn.classList.remove('loading');
        }, 1500);
    });

    // 密码可见切换
    form.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            input.type = input.type === 'password' ? 'text' : 'password';
        });
    });
}

// ===== 注册功能 =====
function initRegister() {
    const form = document.getElementById('registerForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.classList.add('loading');

        const inputs = form.querySelectorAll('input');
        const username = inputs[0].value.trim();
        const email = inputs[1].value.trim();
        const password = inputs[2].value;
        const confirmPassword = inputs[3].value;

        // 验证
        if (password !== confirmPassword) {
            showToast({ title: '注册失败', message: '两次输入的密码不一致', type: 'error' });
            btn.classList.remove('loading');
            return;
        }

        if (password.length < 6) {
            showToast({ title: '注册失败', message: '密码至少需要6位', type: 'error' });
            btn.classList.remove('loading');
            return;
        }

        // 模拟API延迟
        setTimeout(() => {
            if (state.users.some(u => u.email === email)) {
                showToast({ title: '注册失败', message: '该邮箱已被注册', type: 'error' });
                btn.classList.remove('loading');
                return;
            }

            const newUser = { username, email, password, registerTime: Date.now() };
            state.users.push(newUser);
            saveUsers();

            state.currentUser = { username, email, registerTime: Date.now() };
            saveCurrentUser();

            showToast({ title: '注册成功', message: `欢迎加入，${username}！`, type: 'success' });
            navigateTo('home');
            form.reset();
            btn.classList.remove('loading');
        }, 1500);
    });

    // 密码可见切换
    form.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            input.type = input.type === 'password' ? 'text' : 'password';
        });
    });
}

// ===== 退出登录 =====
function initLogout() {
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        state.currentUser = null;
        localStorage.removeItem('currentUser');
        showToast({ title: '已退出登录', type: 'success' });
        navigateTo('home');
    });
}

// ===== 过滤器 =====
function initFilters() {
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.currentFilter = tab.dataset.filter;
            renderPosts();
        });
    });
}

// ===== 导航栏滚动效果 =====
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ===== 称号/角色徽章系统 =====
const ROLE_CONFIG = {
    admin:      { label: '论坛管理', color: '#ef4444', bg: 'rgba(239,68,68,0.15)', icon: '<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4L8 1z"/></svg>' },
    premium:    { label: '正版绑定', color: '#7cb342', bg: 'rgba(124,179,66,0.15)', icon: '<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="1" width="4" height="4" rx="0.5"/><rect x="10" y="1" width="4" height="4" rx="0.5"/><rect x="2" y="7" width="4" height="4" rx="0.5"/><rect x="10" y="7" width="4" height="4" rx="0.5"/><rect x="2" y="13" width="4" height="2" rx="0.5"/><rect x="10" y="13" width="4" height="2" rx="0.5"/></svg>' },
    contributor:{ label: '贡献者', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', icon: '<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1v14M4 5l4-4 4 4M4 11l4 4 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' },
    serverAdmin:{ label: '服务器管理', color: '#06b6d4', bg: 'rgba(6,182,212,0.15)', icon: '<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M2 4h12v8H2zM3 5v6M13 5v6M4 8h8" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>' }
};

function getMcSvg() {
    return ROLE_CONFIG.premium.icon;
}

function renderBadges(mcName, roles) {
    let html = '';
    if (mcName) {
        html += `<span class="role-badge premium-badge" title="Minecraft 玩家: ${mcName}">${getMcSvg()} <span class="role-badge-text">${mcName}</span></span>`;
    }
    if (roles && roles.length > 0) {
        roles.forEach(role => {
            // 如果已通过 mcName 展示了 MC 用户名徽章，跳过 premium 角色避免重复
            if (mcName && role === 'premium') return;
            const cfg = ROLE_CONFIG[role];
            if (cfg) {
                html += `<span class="role-badge" style="--badge-color: ${cfg.color}; --badge-bg: ${cfg.bg};" title="${cfg.label}">${cfg.icon} <span class="role-badge-text">${cfg.label}</span></span>`;
            }
        });
    }
    return html;
}

// ===== 个人中心 =====
function renderProfile() {
    const container = document.getElementById('profileContent');
    if (!state.currentUser) {
        navigateTo('login');
        return;
    }

    const user = state.currentUser;
    const binding = state.mcBindings[user.email];
    const userPosts = state.posts.filter(p => p.authorId === user.email);
    const totalComments = state.posts.reduce((sum, p) => sum + p.comments.filter(c => c.author === user.username).length, 0);

    const allRoles = user.roles || [];
    const hasMc = !!binding;
    const boundInfoHtml = hasMc ? `
            <div class="mc-bound-info">
                <div class="mc-bound-display">
                    <div class="mc-bound-avatar">${binding.username.charAt(0).toUpperCase()}</div>
                    <div>
                        <div class="mc-bound-name">${binding.username}</div>
                        <div class="mc-bound-time">绑定于 ${formatTime(binding.time)}</div>
                    </div>
                    <div class="mc-bound-badge">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z"/></svg>
                        已绑定
                    </div>
                </div>
                <button class="mc-btn mc-btn-unbind" id="unbindMc">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4.667 4.667h6.666c.737 0 1.334.597 1.334 1.333v4c0 .736-.597 1.333-1.334 1.333H4.667M4.667 4.667a1.333 1.333 0 00-1.334 1.333v4c0 .736.597 1.333 1.334 1.333M4.667 4.667v6.666M10.667 2.667V4.667M10.667 11.333v1.334" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    解除绑定
                </button>
            </div>
        ` : `
            <div class="mc-bind-form" id="mcBindForm">
                <div class="form-group">
                    <label>Minecraft 用户名</label>
                    <div class="mc-input-wrapper">
                        <svg class="input-icon" width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                            <rect x="2" y="1" width="4" height="4" rx="0.5"/>
                            <rect x="10" y="1" width="4" height="4" rx="0.5"/>
                            <rect x="2" y="7" width="4" height="4" rx="0.5"/>
                            <rect x="10" y="7" width="4" height="4" rx="0.5"/>
                            <rect x="2" y="13" width="4" height="2" rx="0.5"/>
                            <rect x="10" y="13" width="4" height="2" rx="0.5"/>
                        </svg>
                        <input type="text" id="mcUsernameInput" placeholder="例如：Steve" maxlength="16" pattern="[a-zA-Z0-9_]{3,16}">
                    </div>
                    <div class="mc-input-hint">3-16位英文字母、数字或下划线（Minecraft Java版格式）</div>
                </div>
                <button class="mc-btn mc-btn-bind" id="bindMc">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    绑定
                </button>
            </div>
            <div id="mcStatus"></div>
        `;

    const rolesInfoHtml = allRoles.length > 0 ? `
            <div style="margin-top: 16px;">
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 8px;">当前称号</p>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    ${allRoles.map(role => {
                        const cfg = ROLE_CONFIG[role];
                        return cfg ? `<span class="role-badge" style="--badge-color: ${cfg.color}; --badge-bg: ${cfg.bg}; padding: 6px 14px; font-size: 0.8rem;">${cfg.icon} <span class="role-badge-text">${cfg.label}</span></span>` : '';
                    }).join('')}
                </div>
            </div>
        ` : `
            <div style="margin-top: 16px;">
                <p style="color: var(--text-muted); font-size: 0.85rem;">暂无称号，绑定 Minecraft 账户后将获得「正版绑定」标识</p>
            </div>
        `;

    container.innerHTML = `
        <a href="#" class="back-btn" id="backFromProfile">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M15.833 10H4.167M4.167 10l5.833 5.833M4.167 10l5.833-5.833" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            返回首页
        </a>
        <div class="profile-card">
            <div class="profile-banner"></div>
            <div class="profile-info">
                <div class="profile-avatar-large">${user.username.charAt(0).toUpperCase()}</div>
                <div class="profile-details">
                    <div class="profile-name-section">
                        <h2>${user.username}</h2>
                        <p class="profile-email">${user.email}</p>
                        <div style="margin-top: 8px;">${renderBadges(binding?.username, allRoles)}</div>
                    </div>
                </div>
            </div>
            <div class="profile-info-grid" style="padding: 0 32px 32px;">
                <div class="profile-info-item">
                    <div class="profile-info-label">
                        <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a7 7 0 100 14A7 7 0 008 1zm0 2a5 5 0 110 10A5 5 0 018 3zm-.5 1v3h3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>
                        论坛注册时间
                    </div>
                    <div class="profile-info-value accent">${user.registerTime ? new Date(user.registerTime).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' }) : new Date().toLocaleDateString('zh-CN')}</div>
                </div>
                <div class="profile-info-item">
                    <div class="profile-info-label">
                        <svg viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="1" width="4" height="4" rx="0.5"/><rect x="10" y="1" width="4" height="4" rx="0.5"/><rect x="2" y="7" width="4" height="4" rx="0.5"/><rect x="10" y="7" width="4" height="4" rx="0.5"/></svg>
                        服务器注册时间
                    </div>
                    <div class="profile-info-value green">${binding ? new Date(binding.serverJoinTime || binding.time).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' }) : '未绑定'}</div>
                </div>
                <div class="profile-info-item">
                    <div class="profile-info-label">
                        <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M8 4v4l2.5 1.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>
                        最近上线时间
                    </div>
                    <div class="profile-info-value cyan">${binding ? formatTime(binding.lastSeen) : '未绑定'}</div>
                </div>
                <div class="profile-info-item">
                    <div class="profile-info-label">
                        <svg viewBox="0 0 16 16" fill="currentColor"><path d="M2 4h12v8H2z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M4 8h8" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>
                        累计游戏时间
                    </div>
                    <div class="profile-info-value">${binding ? (binding.playTime || 0) + ' 小时' : '未绑定'}</div>
                </div>
            </div>
        </div>

        <div class="mc-bind-card">
            <div class="mc-bind-header">
                <div class="mc-icon">
                    <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor">
                        <rect x="2" y="1" width="4" height="4" rx="0.5"/>
                        <rect x="10" y="1" width="4" height="4" rx="0.5"/>
                        <rect x="2" y="7" width="4" height="4" rx="0.5"/>
                        <rect x="10" y="7" width="4" height="4" rx="0.5"/>
                        <rect x="2" y="13" width="4" height="2" rx="0.5"/>
                        <rect x="10" y="13" width="4" height="2" rx="0.5"/>
                    </svg>
                </div>
                <div>
                    <div class="mc-bind-title">Minecraft 服务器账户</div>
                    <div class="mc-bind-subtitle">绑定后在论坛中展示你的游戏身份</div>
                </div>
            </div>
            ${boundInfoHtml}
        </div>

        <div class="mc-bind-card">
            <div class="mc-bind-header">
                <div class="mc-icon" style="background: linear-gradient(135deg, var(--primary), var(--secondary));">
                    <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 1l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4L8 1z"/>
                    </svg>
                </div>
                <div>
                    <div class="mc-bind-title">称号与标识</div>
                    <div class="mc-bind-subtitle">你的论坛身份标识会在帖子和评论中展示</div>
                </div>
            </div>
            ${rolesInfoHtml}
        </div>

        <div class="profile-stats">
            <div class="profile-stat-item">
                <span class="profile-stat-number">${userPosts.length}</span>
                <span class="profile-stat-label">发布帖子</span>
            </div>
            <div class="profile-stat-item">
                <span class="profile-stat-number">${totalComments}</span>
                <span class="profile-stat-label">发表评论</span>
            </div>
            <div class="profile-stat-item">
                <span class="profile-stat-number">${userPosts.reduce((s, p) => s + p.views, 0)}</span>
                <span class="profile-stat-label">总浏览量</span>
            </div>
        </div>
    `;

    // 返回按钮
    document.getElementById('backFromProfile').addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('home');
    });

    // 绑定 MC
    if (!hasMc) {
        const bindBtn = document.getElementById('bindMc');
        const mcInput = document.getElementById('mcUsernameInput');
        const statusDiv = document.getElementById('mcStatus');
        let validateTimer = 0; // 用于取消旧的验证定时器

        mcInput.addEventListener('input', () => {
            statusDiv.innerHTML = '';
            clearTimeout(validateTimer); // 取消旧的验证
            const val = mcInput.value.trim();
            if (val.length > 0 && val.length < 3) {
                statusDiv.innerHTML = `<div class="mc-status error"><span class="mc-status-dot"></span>用户名至少需要3个字符</div>`;
            } else if (val.length >= 3) {
                if (!/^[a-zA-Z0-9_]+$/.test(val)) {
                    statusDiv.innerHTML = `<div class="mc-status error"><span class="mc-status-dot"></span>仅支持英文字母、数字和下划线</div>`;
                } else {
                    statusDiv.innerHTML = `<div class="mc-status checking"><span class="mc-status-dot"></span>验证中...</div>`;
                    // 模拟验证延迟
                    validateTimer = setTimeout(() => {
                        const result = validateMcUsername(val);
                        if (result.valid) {
                            statusDiv.innerHTML = `<div class="mc-status success"><span class="mc-status-dot"></span>用户名可用</div>`;
                        } else {
                            statusDiv.innerHTML = `<div class="mc-status error"><span class="mc-status-dot"></span>${result.error}</div>`;
                        }
                    }, 800);
                }
            }
        });

        bindBtn.addEventListener('click', () => {
            const val = mcInput.value.trim();
            if (!val) {
                showToast({ title: '请输入 Minecraft 用户名', type: 'warning' });
                return;
            }
            const result = validateMcUsername(val);
            if (!result.valid) {
                showToast({ title: '绑定失败', message: result.error, type: 'error' });
                return;
            }
            // 执行绑定
            bindBtn.disabled = true;
            bindBtn.innerHTML = '<span class="btn-loader" style="width:16px;height:16px;border-width:2px;"></span> 绑定中...';
            setTimeout(() => {
                state.mcBindings[user.email] = { 
                    username: result.name, 
                    time: Date.now(),
                    serverJoinTime: Date.now(),
                    lastSeen: Date.now() - Math.floor(Math.random() * 3600000 * 72),
                    playTime: Math.floor(Math.random() * 200 + 20)
                };
                saveMcBindings();

                // 更新 currentUser
                user.mcName = result.name;
                if (!user.roles) user.roles = [];
                if (!user.roles.includes('premium')) user.roles.push('premium');
                // 同步到 users 列表
                const storedUser = state.users.find(u => u.email === user.email);
                if (storedUser) {
                    storedUser.mcName = result.name;
                    storedUser.roles = user.roles;
                    saveUsers();
                }
                saveCurrentUser();

                showToast({ title: '绑定成功', message: `已绑定 Minecraft 用户名：${result.name}`, type: 'success' });
                renderProfile();
            }, 1500);
        });
    } else {
        // 解绑
        document.getElementById('unbindMc').addEventListener('click', () => {
            delete state.mcBindings[user.email];
            saveMcBindings();
            delete user.mcName;
            if (user.roles) user.roles = user.roles.filter(r => r !== 'premium');
            const storedUser = state.users.find(u => u.email === user.email);
            if (storedUser) {
                delete storedUser.mcName;
                storedUser.roles = user.roles;
                saveUsers();
            }
            saveCurrentUser();
            showToast({ title: '已解除绑定', message: 'Minecraft 用户名已解绑', type: 'success' });
            renderProfile();
        });
    }
}

// ===== 导航链接 =====
function initNavLinks() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page === 'home') {
                navigateTo('home');
            } else if (page === 'explore') {
                showToast({ title: '探索功能', message: '即将推出，敬请期待！', type: 'info' });
            } else if (page === 'about') {
                showToast({ title: '关于我们', message: '极简论坛 - 一个简约、纯粹的交流空间', type: 'info' });
            }
        });
    });

    document.getElementById('loginBtn').addEventListener('click', () => navigateTo('login'));
    document.getElementById('registerBtn').addEventListener('click', () => navigateTo('register'));

    // 下拉菜单中的链接
    document.querySelectorAll('#userDropdown a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page === 'profile') {
                renderProfile();
                navigateTo('profile');
            } else if (page === 'settings') {
                showToast({ title: '设置', message: '设置功能即将上线', type: 'info' });
            }
        });
    });
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    // 初始化演示数据
    initDemoData();

    // 启动粒子背景
    new ParticleBackground();

    // 初始化所有功能
    initLogin();
    initRegister();
    initLogout();
    initNewPost();
    initFilters();
    initNavbarScroll();
    initNavLinks();

    // 更新导航状态
    updateNavAuth();

    // 渲染帖子
    renderPosts();

    // 首页数字动画
    setTimeout(animateNumbers, 500);

    // 欢迎提示
    if (state.currentUser) {
        setTimeout(() => {
            showToast({
                title: `欢迎回来，${state.currentUser.username}！`,
                message: '今天有什么想分享的吗？',
                type: 'info',
                duration: 5000
            });
        }, 1000);
    }
});
