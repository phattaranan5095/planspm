const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf8');

const oldImg = `<img 
          src={staff.imageUrl} 
          alt={staff.name}
          className="h-28 w-28 rounded-full object-cover shadow-sm border-4 border-white relative z-10 group-hover/personnelCard:scale-105 group-hover/personnelCard:border-slate-50 transition-all duration-500"
          referrerPolicy="no-referrer"
        />`;

const newImg = `{staff.imageUrl ? (
          <img 
            src={staff.imageUrl} 
            alt={staff.name}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
            }}
            className="h-28 w-28 rounded-full object-cover shadow-sm border-4 border-white relative z-10 group-hover/personnelCard:scale-105 group-hover/personnelCard:border-slate-50 transition-all duration-500"
            referrerPolicy="no-referrer"
          />
        ) : null}
        <div className={\`h-28 w-28 rounded-full shadow-sm border-4 border-white relative z-10 flex items-center justify-center bg-slate-100 text-slate-400 group-hover/personnelCard:scale-105 group-hover/personnelCard:border-slate-50 transition-all duration-500 \${staff.imageUrl ? 'hidden' : ''}\`}>
          <User size={40} />
        </div>`;

code = code.replace(oldImg, newImg);
fs.writeFileSync('src/App.tsx', code);
console.log('Patched personnel image fallback');
