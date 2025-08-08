function adminDashboard() {
    return {
        isLoggedIn: false,
        username: '',
        password: '',
        activeTab: 'products',

        // Data
        products: [],
        heroImages: [],
        navigation: [],

        // Toast
        showToast: false,
        toastMessage: '',

        // Hardcoded credentials (in real app, use backend auth)
        validUser: { username: 'admin', password: 'password' },

        async init() {
            if (localStorage.getItem('adminLoggedIn') === 'true') {
                this.isLoggedIn = true;
                await this.loadData();
            }
        },

        async loadData() {
            const [p, h, n] = await Promise.all([
                fetch('/data/products.json').then(r => r.json()),
                fetch('/data/hero.json').then(r => r.json()),
                fetch('/data/navigation.json').then(r => r.json())
            ]);
            this.products = p;
            this.heroImages = h;
            this.navigation = n;
        },

        login() {
            if (this.username === this.validUser.username && this.password === this.validUser.password) {
                this.isLoggedIn = true;
                localStorage.setItem('adminLoggedIn', 'true');
                this.loadData();
            } else {
                this.showToastMessage('Invalid credentials');
            }
        },

        logout() {
            this.isLoggedIn = false;
            localStorage.removeItem('adminLoggedIn');
        },

        addNewProduct() {
            const newId = this.products.length ? Math.max(...this.products.map(p => p.id)) + 1 : 1;
            this.products.push({
                id: newId,
                name: '',
                price: 0,
                description: '',
                image: ''
            });
        },

        deleteProduct(index) {
            this.products.splice(index, 1);
            this.saveProducts();
        },

        saveProducts() {
            this.downloadFile('products.json', this.products);
            this.showToastMessage('Products saved!');
        },

        saveHero() {
            this.downloadFile('hero.json', this.heroImages);
            this.showToastMessage('Hero images saved!');
        },

        saveNavigation() {
            this.downloadFile('navigation.json', this.navigation);
            this.showToastMessage('Navigation saved!');
        },

        downloadFile(filename, data) {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            saveAs(blob, filename); // FileSaver.js
        },

        showToastMessage(msg) {
            this.toastMessage = msg;
            this.showToast = true;
            setTimeout(() => this.showToast = false, 3000);
        }
    };
}