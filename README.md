# 📝 NoteFlow - Modern Notes Application

Aplikasi pencatatan modern dengan RESTful API integration, dibangun menggunakan Webpack, Web Components, dan vanilla JavaScript. Fitur lengkap dengan API integration, loading indicators, toast notifications, dan sistem arsip catatan.

## ✨ **Fitur Aplikasi**

### 🌐 **RESTful API Integration**
- ✅ **Notes API V2**: Integrasi penuh dengan server API
  - `GET /notes` - Ambil semua catatan
  - `POST /notes` - Tambah catatan baru
  - `DELETE /notes/:id` - Hapus catatan
  - `POST /notes/:id/archive` - Arsipkan catatan
  - `POST /notes/:id/unarchive` - Batalkan arsip
- ✅ **Fetch API**: Async/await untuk semua HTTP requests
- ✅ **Loading Indicators**: Spinner animasi saat API calls

### 🧩 **Web Components**
- ✅ **Custom Elements**: Komponen reusable dan modular
- ✅ **App Bar**: Header dengan branding aplikasi
- ✅ **Note Form**: Form input dengan validasi real-time
- ✅ **Note Item**: Display catatan dengan action buttons
- ✅ **Loading Indicator**: Spinner untuk feedback loading
- ✅ **Notification System**: Toast notifications modern

### 🎨 **User Interface & Experience**
- ✅ **Responsive Design**: Desktop, tablet, dan mobile friendly
- ✅ **CSS Grid Layout**: Modern layout system
- ✅ **Glassmorphism Design**: Backdrop blur effects
- ✅ **Font Awesome Icons**: Iconography yang konsisten
- ✅ **Dark Theme**: Modern dark color scheme

### 📝 **Note Management**
- ✅ **Create Notes**: Tambah catatan dengan validasi
- ✅ **Delete Notes**: Hapus catatan dengan konfirmasi
- ✅ **Archive System**: Arsipkan dan kembalikan catatan
- ✅ **View Toggle**: Switch antara catatan aktif dan arsip
- ✅ **Refresh Data**: Manual reload dari server

### 🔧 **Development Tools**
- ✅ **Webpack**: Module bundler dengan dev/prod config
- ✅ **Babel**: ES6+ transpilation
- ✅ **Prettier**: Code formatter untuk konsistensi
- ✅ **Hot Reload**: Development server dengan auto-refresh
- ✅ **Source Maps**: Debugging support

## 🏗️ Struktur Project

```
noteFlow/
├── package.json                    # Dependencies & npm scripts
├── webpack.common.js              # Webpack common config
├── webpack.dev.js                 # Development config
├── webpack.prod.js                # Production config
├── .prettierrc                    # Prettier configuration
├── .gitignore                     # Git ignore rules
├── src/
│   ├── index.html                 # HTML template
│   ├── index.js                   # Application entry point
│   ├── styles/
│   │   └── main.css              # Main stylesheet
│   ├── scripts/
│   │   ├── app.js                # Main application logic
│   │   └── api.js                # API service layer
│   └── components/
│       ├── app-bar.js            # Header component
│       ├── note-item.js          # Note display component
│       ├── note-form.js          # Form component
│       ├── loading-indicator.js  # Loading spinner component
│       └── notification.js       # Toast notification system
├── dist/                          # Build output (generated)
└── README.md                      # Documentation
```

## 🚀 Cara Menjalankan

### **Prerequisites**
- Node.js (v14 atau lebih baru)
- npm atau yarn

### **Installation & Development**

1. **Clone atau download project**
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Development mode**:
   ```bash
   npm run start-dev
   ```
   - Otomatis membuka browser di `http://localhost:3000`
   - Hot reload untuk development
   - Source maps untuk debugging

4. **Production build**:
   ```bash
   npm run build
   ```
   - Output ke folder `dist/`
   - Optimized dan minified
   - Ready untuk deployment

5. **Code formatting**:
   ```bash
   npm run format        # Format semua file
   npm run format:check  # Check formatting
## 🛠️ Teknologi yang Digunakan

### **Core Technologies**
- **HTML5**: Semantic markup dengan custom elements
- **CSS3**: Grid, Flexbox, Glassmorphism, Backdrop-filter
- **JavaScript ES6+**: Classes, Modules, Async/Await, Fetch API
- **Web Components**: Custom Elements dengan observedAttributes

### **Build Tools & Development**
- **Webpack 5**: Module bundler dengan dev/prod configs
- **Babel**: ES6+ transpilation untuk browser compatibility
- **Prettier**: Code formatter untuk konsistensi
- **CSS Loader**: CSS processing dalam webpack
- **HTML Webpack Plugin**: Template processing

### **API & External Services**
- **Notes API V2**: `https://notes-api.dicoding.dev/v2`
- **Font Awesome 6.4.0**: Icon library
- **Google Fonts**: Inter font family

## 📱 Fitur Responsif

- **Desktop**: Layout 2 kolom (form + notes)
- **Tablet**: Layout adaptif dengan grid yang fleksibel
- **Mobile**: Layout 1 kolom dengan stack vertical

## 🎨 Design System

### Color Palette
- **Primary Green**: `#9ac646` (buttons, icons, accents)
- **Dark Background**: `#031119` (main background)
- **Light Text**: `rgba(227, 221, 215, 0.65)` (primary text)
- **Glassmorphism**: `rgba(227, 221, 215, 0.05)` dengan backdrop-filter blur

### Typography & Icons
- **Font**: Inter (Google Fonts) - weights 300, 400, 500, 600, 700
- **Icons**: Font Awesome 6.4.0 untuk konsistensi visual
- **Icon Usage**: Semantic icons untuk setiap fungsi (save, clock, file, etc.)

## 🔧 Custom Elements

### 1. `<app-bar>`
Header aplikasi dengan judul dan deskripsi.

### 2. `<note-item>`
Komponen untuk menampilkan satu catatan dengan attributes:
- `title`: Judul catatan
- `body`: Isi catatan  
- `created-at`: Tanggal pembuatan
- `archived`: Status arsip

### 3. `<note-form>`
Form untuk menambah catatan baru dengan:
- Real-time validation
- Custom events untuk komunikasi
- Error handling

## 📊 Data Structure

```javascript
{
  id: "notes-1",
  title: "Judul Catatan",
  body: "Isi catatan...",
  createdAt: "2022-07-12T10:00:00Z",
  archived: false
}
```

## 🎯 Validasi Form

- **Judul**: Minimal 3 karakter, tidak boleh kosong
- **Isi**: Minimal 10 karakter, tidak boleh kosong
- **Real-time**: Validasi saat mengetik (input event)
- **Visual**: Border merah + pesan error

## 🌟 Code Quality & Best Practices

1. **Clean Code**: JSDoc comments, consistent naming, proper indentation
2. **Security**: XSS prevention dengan `escapeHtml()` method
3. **Performance**: Efficient DOM manipulation, minimal re-renders
4. **Accessibility**: Semantic HTML, proper ARIA labels, keyboard navigation
5. **Architecture**: Modular components, separation of concerns
6. **Standards**: ES6+ features, Web Components API, CSS Grid

## 📊 Technical Implementation

### DOM Manipulation
- `querySelector()` untuk element selection
- `createElement()` untuk dynamic element creation
- `appendChild()` untuk DOM insertion
- Custom events untuk component communication

### Validation Strategy
- Real-time validation dengan `input` events
- Visual feedback dengan error states
- Button state management berdasarkan validation

### Responsive Grid
```css
.notes-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
}
```

## 🚀 Production Ready Features

- ✅ **Error Handling**: Comprehensive error management
- ✅ **Input Sanitization**: XSS protection
- ✅ **Performance Optimized**: Minimal DOM queries
- ✅ **Cross-browser Compatible**: Modern browser support
- ✅ **Maintainable Code**: Modular architecture
- ✅ **Documentation**: Complete JSDoc comments

---

## 🧒Author
- **Afrizal Ilza Munadhif** - *Full Stack Developer*
- Email: ilzamunadhif@gmail.com
- GitHub: [@afrizalilza](https://github.com/afrizalilza)

**NoteFlow - Built with Modern Web Standards, RESTful API & Webpack**
