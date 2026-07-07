import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  ClipboardList, 
  CheckCircle2, 
  Clock, 
  Coins, 
  Download, 
  Search, 
  Plus, 
  X, 
  ChevronRight, 
  ChevronDown, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Lock, 
  Unlock, 
  LogOut, 
  FileText, 
  BarChart3, 
  PieChart, 
  Calendar, 
  ArrowRight, 
  BookOpen, 
  Award, 
  TrendingUp, 
  Send, 
  Check, 
  FileSpreadsheet,
  Globe,
  Briefcase,
  AlertCircle,
  Eye,
  Info,
  Settings,
  Printer,
  Image,
  Palette,
  Edit3,
  Upload,
  Trash2,
  History,
  GripVertical,
  Archive,
  HardDrive
} from 'lucide-react';
import { motion, AnimatePresence, Reorder, useDragControls } from 'motion/react';
import { LineChart, Line, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { Project, BudgetTransaction, NewsItem, DocumentItem, Personnel, MenuItem, AuditLog } from './types';
import { initialNews, initialDocuments, initialPersonnel, initialProjects, initialMenus, initialTransactions } from './data';
// @ts-ignore
import html2pdf from 'html2pdf.js';

// Toast structure
interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

const getMenuIcon = (iconName: string, size = 15) => {
  switch (iconName) {
    case 'Home': return <Building2 size={size} />;
    case 'User': return <User size={size} />;
    case 'Briefcase': return <Briefcase size={size} />;
    case 'FileText': return <FileText size={size} />;
    case 'BarChart3': return <BarChart3 size={size} />;
    case 'Mail': return <Mail size={size} />;
    case 'Globe': return <Globe size={size} />;
    case 'BookOpen': return <BookOpen size={size} />;
    case 'Award': return <Award size={size} />;
    case 'TrendingUp': return <TrendingUp size={size} />;
    case 'Clock': return <Clock size={size} />;
    default: return <Building2 size={size} />;
  }
};

function PersonnelCardItem({
  staff,
  isLoggedIn,
  isDragEnabled,
  onEdit,
  onDelete
}: {
  key?: any;
  staff: Personnel;
  isLoggedIn: boolean;
  isDragEnabled: boolean;
  onEdit: (staff: Personnel) => void;
  onDelete: (id: string) => void;
}) {
  const controls = useDragControls();
  
  return (
    <Reorder.Item 
      value={staff}
      dragListener={false}
      dragControls={controls}
      className={`relative group/personnelCard bg-white rounded-[24px] border border-slate-100 hover:border-slate-300 flex flex-col p-8 items-center text-center shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-500 overflow-hidden ${isDragEnabled ? 'pt-10' : ''}`}
    >
      {/* Decorative gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00668a]/[0.03] to-transparent opacity-0 group-hover/personnelCard:opacity-100 transition-opacity duration-500"></div>

      {isLoggedIn && (
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover/personnelCard:opacity-100 transition-all duration-300 translate-x-4 group-hover/personnelCard:translate-x-0 z-20">
          <button
            onClick={() => onEdit(staff)}
            className="p-2 bg-white text-slate-400 hover:text-[#00668a] hover:bg-slate-50 rounded-xl shadow-sm border border-slate-100 transition-colors cursor-pointer"
            title="แก้ไขข้อมูลบุคลากร"
          >
            <Edit3 size={14} />
          </button>
          <button
            onClick={() => onDelete(staff.id)}
            className="p-2 bg-white text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl shadow-sm border border-slate-100 transition-colors cursor-pointer"
            title="ลบข้อมูลบุคลากร"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
      
      {isDragEnabled && (
        <div 
          onPointerDown={(e) => controls.start(e)}
          className="absolute left-1/2 top-3 -translate-x-1/2 px-4 py-1 flex items-center justify-center text-slate-300 hover:text-[#00668a] hover:bg-slate-50 cursor-grab active:cursor-grabbing transition-colors rounded-full touch-none z-20"
          title="ลากเพื่อจัดเรียง"
        >
          <GripVertical size={16} className="rotate-90" />
        </div>
      )}

      <div className="relative mb-5 z-10 mt-2">
        <div className="absolute -inset-2 bg-gradient-to-br from-[#00668a]/20 to-[#38bdf8]/20 rounded-full opacity-0 group-hover/personnelCard:opacity-100 blur-xl transition-opacity duration-500"></div>
        {staff.imageUrl ? (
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
        <div className={`h-28 w-28 rounded-full shadow-sm border-4 border-white relative z-10 flex items-center justify-center bg-slate-100 text-slate-400 group-hover/personnelCard:scale-105 group-hover/personnelCard:border-slate-50 transition-all duration-500 ${staff.imageUrl ? 'hidden' : ''}`}>
          <User size={40} />
        </div>
      </div>

      <div className="flex flex-col items-center w-full z-10">
        <h4 className="text-base font-display font-bold text-slate-900 group-hover/personnelCard:text-[#00668a] transition-colors">{staff.name}</h4>
        <div className="mt-2 inline-flex">
          <span className="text-[11px] font-semibold text-[#00668a] px-3 py-1 bg-[#00668a]/5 rounded-full border border-[#00668a]/10">{staff.position}</span>
        </div>
        <p className="text-[10px] font-medium text-slate-500 mt-2.5 uppercase tracking-wide">{staff.department}</p>
        
        <div className="mt-6 w-full flex flex-col gap-2.5 text-[11px] text-slate-500 border-t border-slate-100 pt-5">
          <div className="flex items-center justify-center gap-2 hover:text-[#00668a] transition cursor-pointer group/contact">
            <Mail size={13} className="text-slate-400 group-hover/contact:text-[#00668a] transition-colors" />
            <span className="truncate">{staff.email}</span>
          </div>
          <div className="flex items-center justify-center gap-2 hover:text-[#00668a] transition cursor-pointer group/contact">
            <Phone size={13} className="text-slate-400 group-hover/contact:text-[#00668a] transition-colors" />
            <span className="truncate">{staff.phone}</span>
          </div>
        </div>
      </div>
    </Reorder.Item>
  );
}

export default function App() {
  // --- Persistent State ---
  const [news, setNews] = useState<NewsItem[]>(() => {
    const saved = localStorage.getItem('sesao_news');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as NewsItem[];
        const cleaned = parsed.filter(n => !n.id.startsWith('sesao-sync-'));
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('sesao_news', JSON.stringify(cleaned));
        }
        return cleaned;
      } catch (e) {
        return initialNews;
      }
    }
    return initialNews;
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const saved = localStorage.getItem('sesao_documents');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as DocumentItem[];
        const cleaned = parsed.filter(d => !d.id.startsWith('sesao-sync-'));
        const hasStrategyDoc = cleaned.some(d => d.id === 'doc-sesao-strategy-2569');
        if (!hasStrategyDoc) {
          const targetDoc = initialDocuments.find(d => d.id === 'doc-sesao-strategy-2569');
          if (targetDoc) {
            const updated = [targetDoc, ...cleaned];
            localStorage.setItem('sesao_documents', JSON.stringify(updated));
            return updated;
          }
        }
        if (cleaned.length !== parsed.length) {
          localStorage.setItem('sesao_documents', JSON.stringify(cleaned));
        }
        return cleaned;
      } catch (e) {
        return initialDocuments;
      }
    }
    return initialDocuments;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('sesao_projects_v2');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  const [personnel, setPersonnel] = useState<Personnel[]>(() => {
    const saved = localStorage.getItem('sesao_personnel_v2');
    return saved ? JSON.parse(saved) : initialPersonnel;
  });

  const [menus, setMenus] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('sesao_menus');
    if (saved) {
      let parsed = JSON.parse(saved);
      parsed = parsed.map((m: any) => 
        m.key === 'projects' && m.label === 'ข้อมูลโครงการ' ? { ...m, label: 'ข้อมูลโครงการ 2569' } : m
      );
      // Filter out 'works' tab to completely remove it
      parsed = parsed.filter((m: any) => m.key !== 'works' && m.label !== 'ผลงาน');
      return parsed;
    }
    const init = [...initialMenus];
    return init.map(m => m.key === 'projects' ? { ...m, label: 'ข้อมูลโครงการ 2569' } : m);
  });

  const [transactions, setTransactions] = useState<BudgetTransaction[]>(() => {
    const saved = localStorage.getItem('sesao_transactions_v2');
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  // --- UI Control State ---
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [budgetViewMode, setBudgetViewMode] = useState<'chart' | 'infographic'>('chart');
  const [searchQuery, setSearchQuery] = useState('');
  const [newsCategoryFilter, setNewsCategoryFilter] = useState<'All' | 'Announcement' | 'Policy' | 'Report'>('All');
  const [projectStatusFilter, setProjectStatusFilter] = useState<'All' | 'ongoing' | 'completed' | 'cancelled' | 'not_started'>('All');
  
  // --- Menu Configurator States ---
  const [showMenuConfigModal, setShowMenuConfigModal] = useState(false);
  const [editingMenuKey, setEditingMenuKey] = useState<string | null>(null);
  const [editingMenuLabel, setEditingMenuLabel] = useState('');
  const [editingMenuIcon, setEditingMenuIcon] = useState('Home');
  const [newMenuLabel, setNewMenuLabel] = useState('');
  const [newMenuIcon, setNewMenuIcon] = useState('Globe');
  const [newMenuContent, setNewMenuContent] = useState('');
  const [newMenuKey, setNewMenuKey] = useState('');

  // --- Auth State ---
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('sesao_logged_in') === 'true';
  });
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // --- Modal Control State ---
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showImportProjectModal, setShowImportProjectModal] = useState(false);
  const [showPersonnelModal, setShowPersonnelModal] = useState(false);
  const [editingPersonnel, setEditingPersonnel] = useState<Personnel | null>(null);
  const [showAddNewsModal, setShowAddNewsModal] = useState(false);
  const [showAddDocModal, setShowAddDocModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState<DocumentItem | null>(null);
  const [activeNewsDetail, setActiveNewsDetail] = useState<NewsItem | null>(null);
  const [activeDocDetail, setActiveDocDetail] = useState<DocumentItem | null>(null);
  const [activeProjectDetail, setActiveProjectDetail] = useState<Project | null>(null);

  // --- Project Cutoff Form States ---
  const [selectedCutoffProjectId, setSelectedCutoffProjectId] = useState('');
  const [cutoffAmount, setCutoffAmount] = useState<string>('');
  const [cutoffType, setCutoffType] = useState<'deduct' | 'freeze' | 'reallocate' | 'add'>('deduct');
  const [cutoffReason, setCutoffReason] = useState('');
  const [cutoffExecutor, setCutoffExecutor] = useState('นางสาวภัทรนันท์ แสนลิ้ม');
  const [searchTxQuery, setSearchTxQuery] = useState('');
  const [searchDocQuery, setSearchDocQuery] = useState('');
  const [docCategoryFilter, setDocCategoryFilter] = useState<'All' | 'policy' | 'strategy' | 'manual'>('All');
  const [personnelSearchQuery, setPersonnelSearchQuery] = useState('');
  const [personnelDepartmentFilter, setPersonnelDepartmentFilter] = useState('All');

  // --- Banner Background States ---
  const [bannerBgType, setBannerBgType] = useState<'gradient' | 'preset' | 'custom'>(() => {
    return (localStorage.getItem('banner_bg_type') as any) || 'gradient';
  });
  const [bannerBgPreset, setBannerBgPreset] = useState(() => {
    return localStorage.getItem('banner_bg_preset') || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80';
  });
  const [bannerBgCustomUrl, setBannerBgCustomUrl] = useState(() => {
    return localStorage.getItem('banner_bg_custom_url') || '';
  });
  const [showBannerConfig, setShowBannerConfig] = useState(false);

  // --- Editable Header States ---
  const [siteTitleEn, setSiteTitleEn] = useState(() => {
    return localStorage.getItem('sesao_site_title_en') || 'SESAO Sakon Nakhon';
  });
  const [siteTitleTh, setSiteTitleTh] = useState(() => {
    return localStorage.getItem('sesao_site_title_th') || 'สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาสกลนคร';
  });
  const [bannerTitle, setBannerTitle] = useState(() => {
    return localStorage.getItem('sesao_banner_title') || 'โครงการตามแผนปฏิบัติการ 2569';
  });
  const [bannerSubtitle, setBannerSubtitle] = useState(() => {
    return localStorage.getItem('sesao_banner_subtitle') || 'โครงการตามแผนปฏิบัติการ ประจำปีงบประมาณ พ.ศ.2569 สพม.สกลนคร';
  });
  const [tabNewsTitle, setTabNewsTitle] = useState(() => {
    return localStorage.getItem('sesao_tab_news_title') || 'ข่าวสารและประกาศ';
  });
  const [tabProjectsTitle, setTabProjectsTitle] = useState(() => {
    const saved = localStorage.getItem('sesao_tab_projects_title');
    if (saved && saved !== 'ทะเบียนโครงการ (Projects Tracker)') return saved;
    return 'ทะเบียนโครงการ 2569 (Projects Tracker)';
  });
  const [tabPlanningTitle, setTabPlanningTitle] = useState(() => {
    return localStorage.getItem('sesao_tab_planning_title') || 'คลังเอกสาร นโยบาย และแผนงาน (Planning Repository)';
  });
  const [tabPersonnelTitle, setTabPersonnelTitle] = useState(() => {
    return localStorage.getItem('sesao_tab_personnel_title') || 'ทำเนียบบุคลากร';
  });
  const [tabStatisticsTitle, setTabStatisticsTitle] = useState(() => {
    const saved = localStorage.getItem('sesao_tab_statistics_title');
    if (saved && saved !== 'สถิติและงบประมาณ (Statistics & Budget Analytics)') return saved;
    return 'สถิติและงบประมาณ 2569 (Statistics & Budget Analytics)';
  });
  const [tabContactTitle, setTabContactTitle] = useState(() => {
    return localStorage.getItem('sesao_tab_contact_title') || 'ส่งข้อความถึงสำนักงาน';
  });

  const [showEditHeadersModal, setShowEditHeadersModal] = useState(false);

  const [tempSiteTitleEn, setTempSiteTitleEn] = useState(siteTitleEn);
  const [tempSiteTitleTh, setTempSiteTitleTh] = useState(siteTitleTh);
  const [tempBannerTitle, setTempBannerTitle] = useState(bannerTitle);
  const [tempBannerSubtitle, setTempBannerSubtitle] = useState(bannerSubtitle);
  const [tempTabNewsTitle, setTempTabNewsTitle] = useState(tabNewsTitle);
  const [tempTabProjectsTitle, setTempTabProjectsTitle] = useState(tabProjectsTitle);
  const [tempTabPlanningTitle, setTempTabPlanningTitle] = useState(tabPlanningTitle);
  const [tempTabPersonnelTitle, setTempTabPersonnelTitle] = useState(tabPersonnelTitle);
  const [tempTabStatisticsTitle, setTempTabStatisticsTitle] = useState(tabStatisticsTitle);
  const [tempTabContactTitle, setTempTabContactTitle] = useState(tabContactTitle);

  // --- Project Alert System States & Helpers ---
  const [filterOnlyAlerts, setFilterOnlyAlerts] = useState(false);

  const getDaysRemaining = (endDateStr: string) => {
    const end = new Date(endDateStr);
    const today = new Date();
    end.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diffTime = end.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const isProjectAlert = (proj: Project) => {
    if (proj.status === 'completed' || proj.status === 'cancelled') return false;
    const daysRemaining = getDaysRemaining(proj.endDate);
    const utilization = proj.budget > 0 ? (proj.spent / proj.budget) : 0;
    return daysRemaining <= 30 && utilization < 0.50;
  };

  // --- Form States ---
  const [newProject, setNewProject] = useState<Partial<Project>>({
    nameThai: '',
    nameEng: '',
    code: '',
    budget: 500000,
    spent: 0,
    status: 'ongoing',
    department: 'กลุ่มนโยบายและแผน',
    manager: '',
    description: '',
    startDate: '2026-07-01',
    endDate: '2027-06-30'
  });

  const [newNews, setNewNews] = useState<Partial<NewsItem>>({
    title: '',
    description: '',
    content: '',
    category: 'Announcement',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop'
  });

  const [newDoc, setNewDoc] = useState<Partial<DocumentItem>>({
    title: '',
    description: '',
    category: 'policy',
    version: 'v1.0',
    fileSize: '2.5 MB',
    fileUrl: ''
  });

  // --- Contact Form State ---
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    school: '',
    message: ''
  });

  // --- Toasts State ---
  const [toasts, setToasts] = useState<Toast[]>([]);

  // --- Save Changes to LocalStorage ---
  useEffect(() => {
    localStorage.setItem('sesao_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('sesao_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('sesao_projects_v2', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('sesao_menus', JSON.stringify(menus));
  }, [menus]);

  useEffect(() => {
    localStorage.setItem('sesao_transactions_v2', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('sesao_personnel_v2', JSON.stringify(personnel));
  }, [personnel]);

  // --- Toast Trigger Helper ---
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // --- Calculate Dynamic Metrics ---
  const totalProjectsCount = projects.length;
  const completedProjectsCount = projects.filter(p => p.status === 'completed').length;
  const ongoingProjectsCount = projects.filter(p => p.status === 'ongoing').length;
  
  // Calculate aggregate budget and spent
  const totalBudget = projects.reduce((acc, curr) => acc + curr.budget, 0);
  const totalSpent = projects.reduce((acc, curr) => acc + curr.spent, 0);
  const budgetUtilizationRate = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

  // Calculate Department Budgets dynamically from projects state
  const departmentsData = (() => {
    const deptsMap: { [key: string]: { budget: number; spent: number; count: number } } = {};
    
    projects.forEach(p => {
      const dept = p.department || 'ไม่ระบุกลุ่มงาน';
      if (!deptsMap[dept]) {
        deptsMap[dept] = { budget: 0, spent: 0, count: 0 };
      }
      deptsMap[dept].budget += p.budget;
      deptsMap[dept].spent += p.spent;
      deptsMap[dept].count += 1;
    });
    
    return Object.entries(deptsMap).map(([name, data]) => ({
      name,
      budget: data.budget,
      spent: data.spent,
      count: data.count,
      utilizationRate: data.budget > 0 ? Math.round((data.spent / data.budget) * 100) : 0
    })).sort((a, b) => b.budget - a.budget); // Sort by budget descending
  })();

  const highestBudgetDept = departmentsData.length > 0 ? departmentsData[0] : null;
  const topUtilizationDept = departmentsData.length > 0 ? [...departmentsData].sort((a, b) => b.utilizationRate - a.utilizationRate)[0] : null;

  // --- Next Deadline Countdown (Thai Academic Year Milestone) ---
  // We'll set the deadline to 30 Sept of the current or next year based on current local time
  const targetDeadlineStr = '30 Sept 2026';
  const targetDeadlineDate = new Date('2026-09-30T00:00:00');
  const now = new Date();
  const diffTime = targetDeadlineDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // --- Authentication Handlers ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim().toLowerCase() === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
      localStorage.setItem('sesao_logged_in', 'true');
      setShowLoginModal(false);
      setUsername('');
      setPassword('');
      setLoginError('');
      showToast('เข้าสู่ระบบสำเร็จในฐานะผู้ดูแลระบบ', 'success');
    } else {
      setLoginError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง (ทดสอบด้วย admin / admin)');
      showToast('การเข้าสู่ระบบล้มเหลว', 'error');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('sesao_logged_in', 'false');
    showToast('ออกจากระบบเรียบร้อยแล้ว', 'info');
  };

  // --- Project Management Actions ---
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.nameThai || !newProject.nameEng || !newProject.code || !newProject.manager) {
      showToast('กรุณากรอกข้อมูลสำคัญให้ครบถ้วน', 'error');
      return;
    }

    if (newProject.spent > newProject.budget) {
      showToast('ยอดเบิกจ่ายสะสมต้องไม่เกินงบประมาณตั้งต้น', 'error');
      return;
    }

    const currentUser = 'ผู้ดูแลระบบ';
    const timestamp = new Date().toLocaleString('th-TH');

    if (editingProject) {
      const changes: string[] = [];
      if (editingProject.budget !== newProject.budget) {
        changes.push(`แก้ไขงบประมาณจาก ฿${editingProject.budget?.toLocaleString()} เป็น ฿${Number(newProject.budget).toLocaleString()}`);
      }
      if (editingProject.spent !== newProject.spent) {
        changes.push(`แก้ไขยอดเบิกจ่ายจาก ฿${editingProject.spent?.toLocaleString()} เป็น ฿${Number(newProject.spent).toLocaleString()}`);
      }
      if (editingProject.status !== newProject.status) {
        changes.push(`เปลี่ยนสถานะเป็น ${newProject.status === 'completed' ? 'เสร็จสิ้น' : newProject.status === 'ongoing' ? 'กำลังดำเนินการ' : newProject.status === 'cancelled' ? 'ยกเลิกการดำเนินงาน' : 'ยังไม่เริ่ม'}`);
      }
      if (editingProject.manager !== newProject.manager) {
        changes.push(`เปลี่ยนผู้รับผิดชอบเป็น ${newProject.manager}`);
      }
      if (changes.length === 0) {
        changes.push(`แก้ไขข้อมูลทั่วไป`);
      }

      const log: AuditLog = {
        id: `log-${Date.now()}`,
        action: 'แก้ไขข้อมูลโครงการ',
        details: changes.join(', '),
        executor: currentUser,
        timestamp
      };

      setProjects(prev => prev.map(p => {
        if (p.id === editingProject.id) {
          const updatedLogs = [log, ...(p.auditLogs || [])];
          return { ...p, ...newProject, auditLogs: updatedLogs } as Project;
        }
        return p;
      }));
      setEditingProject(null);
      showToast('แก้ไขข้อมูลโครงการสำเร็จ', 'success');
    } else {
      const log: AuditLog = {
        id: `log-${Date.now()}`,
        action: 'สร้างโครงการ',
        details: `เริ่มต้นโครงการด้วยงบประมาณ ฿${Number(newProject.budget).toLocaleString()}`,
        executor: currentUser,
        timestamp
      };

      const created: Project = {
        id: `proj-${Date.now()}`,
        nameThai: newProject.nameThai,
        nameEng: newProject.nameEng,
        code: newProject.code,
        budget: Number(newProject.budget) || 0,
        spent: Number(newProject.spent) || 0,
        status: (newProject.status as any) || 'ongoing',
        department: newProject.department || 'กลุ่มนโยบายและแผน',
        manager: newProject.manager,
        description: newProject.description || '',
        startDate: newProject.startDate || '2026-07-01',
        endDate: newProject.endDate || '2027-06-30',
        auditLogs: [log]
      };
      setProjects([created, ...projects]);
      showToast(`เพิ่มโครงการ "${created.nameEng}" สำเร็จ!`, 'success');
    }

    setShowAddProjectModal(false);
    // Reset form
    setNewProject({
      nameThai: '',
      nameEng: '',
      code: '',
      budget: 500000,
      spent: 0,
      status: 'ongoing',
      department: 'กลุ่มนโยบายและแผน',
      manager: '',
      description: '',
      startDate: '2026-07-01',
      endDate: '2027-06-30'
    });
  };

  const handleEditProjectClick = (project: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingProject(project);
    setNewProject(project);
    setShowAddProjectModal(true);
  };

  const handleDeleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('คุณแน่ใจหรือไม่ที่จะลบโครงการนี้?')) {
      setProjects(prev => prev.filter(p => p.id !== id));
      showToast('ลบโครงการสำเร็จ', 'success');
    }
  };

  // --- File Import Actions for Projects Tracker ---
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcessing(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileProcessing(e.target.files[0]);
    }
  };

  const parseCSV = (text: string): Partial<Project>[] => {
    const lines = text.split(/\r?\n/);
    if (lines.length < 2) return [];
    
    // Clean headers
    const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
    const projectsList: Partial<Project>[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      const values: string[] = [];
      let current = '';
      let inQuotes = false;
      for (let j = 0; j < line.length; j++) {
        const char = line[j];
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          values.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      values.push(current.trim());
      
      const rowObj: any = {};
      headers.forEach((header, index) => {
        let val = values[index] || '';
        val = val.replace(/^["']|["']$/g, '');
        
        const hLower = header.toLowerCase();
        if (hLower === 'code' || hLower === 'รหัสโครงการ' || hLower === 'รหัส') {
          rowObj.code = val;
        } else if (hLower === 'namethai' || hLower === 'ชื่อภาษาไทย' || hLower === 'ชื่อไทย' || hLower === 'ชื่อโครงการ') {
          rowObj.nameThai = val;
        } else if (hLower === 'nameeng' || hLower === 'ชื่อภาษาอังกฤษ' || hLower === 'ชื่ออังกฤษ' || hLower === 'ชื่อโครงการภาษาอังกฤษ') {
          rowObj.nameEng = val;
        } else if (hLower === 'budget' || hLower === 'งบประมาณ') {
          rowObj.budget = Number(val) || 0;
        } else if (hLower === 'spent' || hLower === 'เบิกจ่ายแล้ว' || hLower === 'งบที่เบิกจ่ายแล้ว') {
          rowObj.spent = Number(val) || 0;
        } else if (hLower === 'status' || hLower === 'สถานะ') {
          let statusVal = val.toLowerCase();
          if (statusVal === 'เสร็จสิ้น' || statusVal === 'completed') {
            rowObj.status = 'completed';
          } else if (statusVal === 'ยังไม่เริ่ม' || statusVal === 'ยังไม่เริ่มต้น' || statusVal === 'not_started') {
            rowObj.status = 'not_started';
          } else {
            rowObj.status = 'ongoing';
          }
        } else if (hLower === 'department' || hLower === 'หน่วยงาน' || hLower === 'กลุ่มงาน') {
          rowObj.department = val;
        } else if (hLower === 'manager' || hLower === 'ผู้รับผิดชอบ' || hLower === 'ผู้จัดการ') {
          rowObj.manager = val;
        } else if (hLower === 'description' || hLower === 'รายละเอียด' || hLower === 'คำอธิบาย') {
          rowObj.description = val;
        } else if (hLower === 'startdate' || hLower === 'วันที่เริ่ม' || hLower === 'เริ่มต้น') {
          rowObj.startDate = val;
        } else if (hLower === 'enddate' || hLower === 'วันที่สิ้นสุด' || hLower === 'สิ้นสุด') {
          rowObj.endDate = val;
        }
      });
      
      if (rowObj.nameThai && rowObj.code) {
        projectsList.push(rowObj);
      }
    }
    return projectsList;
  };

  const handleFileProcessing = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        let importedList: Partial<Project>[] = [];
        
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(text);
          const parsedArray = Array.isArray(parsed) ? parsed : [parsed];
          importedList = parsedArray.filter(p => p && (p.nameThai || p.nameEng) && p.code);
        } else if (file.name.endsWith('.csv')) {
          importedList = parseCSV(text);
        } else {
          try {
            const parsed = JSON.parse(text);
            const parsedArray = Array.isArray(parsed) ? parsed : [parsed];
            importedList = parsedArray.filter(p => p && (p.nameThai || p.nameEng) && p.code);
          } catch {
            importedList = parseCSV(text);
          }
        }

        if (importedList.length === 0) {
          showToast('ไม่สามารถนำเข้าข้อมูลได้ กรุณาตรวจสอบชื่อคอลัมน์และข้อมูลในไฟล์', 'error');
          return;
        }

        const validProjects: Project[] = importedList.map((p, idx) => ({
          id: p.id || `proj-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
          nameThai: p.nameThai || p.nameEng || 'โครงการไม่มีชื่อภาษาไทย',
          nameEng: p.nameEng || p.nameThai || 'Untitled Project',
          code: p.code || `IMPORT-${Date.now()}-${idx}`,
          budget: Number(p.budget) || 0,
          spent: Number(p.spent) || 0,
          deducted: Number(p.deducted) || 0,
          status: (p.status as any) || 'ongoing',
          department: p.department || 'กลุ่มนโยบายและแผน',
          manager: p.manager || 'ผู้ดูแลระบบ',
          description: p.description || '',
          startDate: p.startDate || '2026-07-01',
          endDate: p.endDate || '2027-06-30'
        }));

        setProjects(prev => [...validProjects, ...prev]);
        showToast(`นำเข้าสำเร็จเรียบร้อย! โครงการจำนวน ${validProjects.length} รายการ ถูกเพิ่มลงในทะเบียนแล้ว`, 'success');
        setShowImportProjectModal(false);
      } catch (err) {
        console.error(err);
        showToast('เกิดข้อผิดพลาดในการเปิดและอ่านข้อมูลไฟล์', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadJSONTemplate = () => {
    const template = [
      {
        code: "SKN-2026-001",
        nameThai: "โครงการเสริมสร้างนวัตกรรมการเรียนรู้เชิงบูรณาการ",
        nameEng: "Integrated Innovative Learning Program",
        budget: 500000,
        spent: 120000,
        status: "ongoing",
        department: "กลุ่มนโยบายและแผน",
        manager: "นายวิชาการ พลศึกษา",
        description: "โครงการส่งเสริมและยกระดับศักยภาพวิชาการโรงเรียนมัธยมศึกษานำร่องประจำจังหวัด",
        startDate: "2026-07-01",
        endDate: "2027-06-30"
      }
    ];
    const blob = new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project_template.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('ดาวน์โหลดโครงร่างไฟล์ JSON เรียบร้อยแล้ว', 'success');
  };

  const handleDownloadCSVTemplate = () => {
    const headers = "code,nameThai,nameEng,budget,spent,status,department,manager,description,startDate,endDate\n";
    const sample = "SKN-2026-001,โครงการเสริมสร้างนวัตกรรมการเรียนรู้เชิงบูรณาการ,Integrated Innovative Learning Program,500000,120000,ongoing,กลุ่มนโยบายและแผน,นายวิชาการ พลศึกษา,โครงการส่งเสริมและยกระดับศักยภาพวิชาการ,2026-07-01,2027-06-30\n";
    const blob = new Blob([headers + sample], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project_template.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast('ดาวน์โหลดเทมเพลตไฟล์ CSV เรียบร้อยแล้ว', 'success');
  };

  // --- Personnel Management State & Actions ---
  const [personnelFormData, setPersonnelFormData] = useState<Partial<Personnel>>({
    name: '', position: '', department: '', email: '', phone: '', imageUrl: ''
  });

  const handleSavePersonnel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personnelFormData.name || !personnelFormData.position) {
      showToast('กรุณากรอกชื่อและตำแหน่งให้ครบถ้วน', 'error');
      return;
    }

    if (editingPersonnel) {
      setPersonnel(prev => prev.map(p => 
        p.id === editingPersonnel.id ? { ...p, ...personnelFormData } as Personnel : p
      ));
      showToast('แก้ไขข้อมูลบุคลากรสำเร็จ', 'success');
    } else {
      const newPerson: Personnel = {
        id: `personnel-${Date.now()}`,
        name: personnelFormData.name || '',
        position: personnelFormData.position || '',
        department: personnelFormData.department || '',
        email: personnelFormData.email || '',
        phone: personnelFormData.phone || '',
        imageUrl: personnelFormData.imageUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        level: personnel.length + 1
      };
      setPersonnel(prev => [...prev, newPerson]);
      showToast('เพิ่มข้อมูลบุคลากรสำเร็จ', 'success');
    }
    setShowPersonnelModal(false);
  };

  const handleDeletePersonnel = (id: string) => {
    if (confirm('คุณแน่ใจหรือไม่ที่จะลบข้อมูลบุคลากรนี้?')) {
      setPersonnel(prev => prev.filter(p => p.id !== id));
      showToast('ลบข้อมูลบุคลากรสำเร็จ', 'success');
    }
  };

  const handleEditPersonnelClick = (person: Personnel) => {
    setEditingPersonnel(person);
    setPersonnelFormData(person);
    setShowPersonnelModal(true);
  };

  const handleAddPersonnelClick = () => {
    setEditingPersonnel(null);
    setPersonnelFormData({
      name: '', position: '', department: '', email: '', phone: '', imageUrl: ''
    });
    setShowPersonnelModal(true);
  };

  // --- News Management Actions ---
  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNews.title || !newNews.description || !newNews.content) {
      showToast('กรุณากรอกหัวข้อและเนื้อหาข่าวให้ครบถ้วน', 'error');
      return;
    }

    // Assign realistic images by category if left default
    let finalImg = newNews.imageUrl;
    if (!finalImg || finalImg.includes('unsplash.com/photo-1556761175-5973dc0f32e7')) {
      if (newNews.category === 'Announcement') {
        finalImg = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800';
      } else if (newNews.category === 'Policy') {
        finalImg = 'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=800';
      } else {
        finalImg = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800';
      }
    }

    const created: NewsItem = {
      id: `news-${Date.now()}`,
      title: newNews.title,
      description: newNews.description,
      content: newNews.content,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      category: (newNews.category as any) || 'Announcement',
      imageUrl: finalImg || 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=800',
      views: 1
    };

    setNews([created, ...news]);
    setShowAddNewsModal(false);
    setNewNews({
      title: '',
      description: '',
      content: '',
      category: 'Announcement',
      imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800'
    });
    showToast(`เผยแพร่ข่าวประชาสัมพันธ์ใหม่สำเร็จ!`, 'success');
  };

  // --- Document Actions ---
  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoc.title || !newDoc.description) {
      showToast('กรุณากรอกข้อมูลเอกสารให้ครบถ้วน', 'error');
      return;
    }

    if (editingDoc) {
      const updatedDocs = documents.map(doc => {
        if (doc.id === editingDoc.id) {
          return {
            ...doc,
            title: newDoc.title || doc.title,
            description: newDoc.description || doc.description,
            category: (newDoc.category as any) || doc.category,
            version: newDoc.version || doc.version,
            fileSize: newDoc.fileSize || doc.fileSize,
            fileUrl: newDoc.fileUrl || doc.fileUrl,
            updateDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
          };
        }
        return doc;
      });
      setDocuments(updatedDocs);
      showToast(`อัปเดตเอกสาร "${newDoc.title}" สำเร็จ!`, 'success');
    } else {
      const created: DocumentItem = {
        id: `doc-${Date.now()}`,
        title: newDoc.title,
        description: newDoc.description,
        category: (newDoc.category as any) || 'policy',
        version: newDoc.version || 'v1.0',
        downloadCount: 0,
        fileSize: newDoc.fileSize || '1.8 MB',
        updateDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        fileUrl: newDoc.fileUrl || '#'
      };
      setDocuments([created, ...documents]);
      showToast(`เพิ่มเอกสารแผยแพร่ "${created.title}" สำเร็จ!`, 'success');
    }

    setShowAddDocModal(false);
    setEditingDoc(null);
    setNewDoc({
      title: '',
      description: '',
      category: 'policy',
      version: 'v1.0',
      fileSize: '2.5 MB',
      fileUrl: ''
    });
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        showToast('กรุณาอัปโหลดไฟล์ PDF เท่านั้น', 'error');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast('ขนาดไฟล์ต้องไม่เกิน 5MB', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewDoc({
          ...newDoc,
          fileUrl: event.target?.result as string,
          fileSize: (file.size / (1024 * 1024)).toFixed(1) + ' MB'
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditDocClick = (doc: DocumentItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingDoc(doc);
    setNewDoc(doc);
    setShowAddDocModal(true);
  };

  const handleDeleteDoc = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('คุณต้องการลบเอกสารนี้ใช่หรือไม่?')) {
      setDocuments(prev => prev.filter(d => d.id !== id));
      showToast('ลบเอกสารเรียบร้อยแล้ว', 'success');
    }
  };

  // --- Document Simulated Download ---
  const handleDownloadDoc = (docId: string, docTitle: string) => {
    // Show Toast download spinner
    showToast(`กำลังเริ่มต้นดาวน์โหลด: ${docTitle}...`, 'info');
    
    const doc = documents.find(d => d.id === docId);
    if (doc && doc.fileUrl && doc.fileUrl !== '#') {
      const link = document.createElement('a');
      link.href = doc.fileUrl;
      link.download = `${docTitle}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    setTimeout(() => {
      setDocuments(prevDocs => 
        prevDocs.map(d => d.id === docId ? { ...d, downloadCount: d.downloadCount + 1 } : d)
      );
      showToast(`ดาวน์โหลดสำเร็จ: ${docTitle} (${doc?.fileSize || '2.4MB'})`, 'success');
    }, 1200);
  };

  // --- Contact Form Submission ---
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message || !contactForm.subject) {
      showToast('กรุณากรอกข้อมูลส่วนติดต่อที่จำเป็นให้ครบถ้วน', 'error');
      return;
    }
    showToast('กำลังส่งข้อความของคุณไปยังกลุ่มงานนโยบายและแผน...', 'info');
    
    setTimeout(() => {
      showToast(`ขอบคุณคุณ ${contactForm.name}! ส่งข้อความเรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อกลับโดยเร็วที่สุด`, 'success');
      setContactForm({
        name: '',
        email: '',
        subject: '',
        phone: '',
        school: '',
        message: ''
      });
    }, 1500);
  };

  // --- Menu Management Handlers ---
  const handleToggleMenuVisibility = (key: string) => {
    if (key === 'home') {
      showToast('ไม่สามารถซ่อนแถบหน้าหลักได้เพื่อความถูกต้องของระบบนำทาง', 'error');
      return;
    }
    setMenus(prev => prev.map(m => m.key === key ? { ...m, visible: !m.visible } : m));
    showToast('ปรับปรุงการแสดงผลแถบเรียบร้อยแล้ว', 'success');
  };

  const handleMoveMenuUp = (index: number) => {
    if (index === 0) return;
    setMenus(prev => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[index - 1];
      next[index - 1] = temp;
      return next;
    });
  };

  const handleMoveMenuDown = (index: number) => {
    if (index === menus.length - 1) return;
    setMenus(prev => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[index + 1];
      next[index + 1] = temp;
      return next;
    });
  };

  const handleStartEditMenu = (menu: MenuItem) => {
    setEditingMenuKey(menu.key);
    setEditingMenuLabel(menu.label);
    setEditingMenuIcon(menu.iconName);
  };

  const handleSaveMenuEdit = (key: string) => {
    if (!editingMenuLabel.trim()) {
      showToast('กรุณากรอกชื่อเมนู', 'error');
      return;
    }
    setMenus(prev => prev.map(m => m.key === key ? { ...m, label: editingMenuLabel, iconName: editingMenuIcon } : m));
    setEditingMenuKey(null);
    showToast('แก้ไขข้อมูลเมนูสำเร็จ', 'success');
  };

  const handleCreateMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuLabel.trim()) {
      showToast('กรุณากรอกชื่อเมนู', 'error');
      return;
    }
    
    const generatedKey = 'custom_' + Date.now().toString(36);
    const newItem: MenuItem = {
      key: generatedKey,
      label: newMenuLabel,
      visible: true,
      iconName: newMenuIcon,
      isCustom: true,
      customContent: newMenuContent || `ยินดีต้อนรับสู่หน้า ${newMenuLabel}\n\nนี่คือหน้าเมนูที่สร้างขึ้นใหม่โดยผู้ใช้งาน คุณสามารถเขียนข้อความ รายละเอียด หรือคำแนะนำต่างๆ ได้จากแผงตั้งค่าเมนูนี้`
    };

    setMenus(prev => [...prev, newItem]);
    setCurrentTab(generatedKey);
    
    setNewMenuLabel('');
    setNewMenuIcon('Globe');
    setNewMenuContent('');
    
    showToast(`เพิ่มเมนูใหม่ "${newMenuLabel}" เรียบร้อยแล้ว!`, 'success');
  };

  const handleDeleteMenu = (key: string) => {
    if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการลบแถบเมนูนี้อย่างถาวร?')) return;
    
    setMenus(prev => prev.filter(m => m.key !== key));
    if (currentTab === key) {
      setCurrentTab('home');
    }
    showToast('ลบแถบเมนูเรียบร้อยแล้ว', 'info');
  };

  const handleResetMenus = () => {
    if (confirm('ต้องการรีเซ็ตโครงสร้างแถบเมนูทั้งหมดกลับเป็นค่าเริ่มต้นใช่หรือไม่?')) {
      setMenus(initialMenus);
      setCurrentTab('home');
      showToast('รีเซ็ตแถบเมนูกลับเป็นค่าเริ่มต้นเรียบร้อยแล้ว', 'success');
    }
  };

  // --- Project Cutoff & Deduction Handlers ---
  const handleExecuteCutoff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCutoffProjectId) {
      showToast('กรุณาเลือกโครงการที่ต้องการทำรายการ', 'error');
      return;
    }
    const parsedAmount = parseFloat(cutoffAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      showToast('กรุณาระบุจำนวนเงินที่ถูกต้องและมากกว่า 0', 'error');
      return;
    }

    const project = projects.find(p => p.id === selectedCutoffProjectId);
    if (!project) {
      showToast('ไม่พบข้อมูลโครงการดังกล่าว', 'error');
      return;
    }

    // Safety checks: can't deduct more than unspent remaining balance
    const remainingBudget = project.budget - project.spent;
    if (cutoffType !== 'add' && parsedAmount > remainingBudget) {
      showToast(`ยอดตัดจ่าย (฿${parsedAmount.toLocaleString()}) เกินกว่ายอดคงเหลือในโครงการ (฿${remainingBudget.toLocaleString()})`, 'error');
      return;
    }

    const newTx: BudgetTransaction = {
      id: 'tx_' + Date.now().toString(36),
      projectId: project.id,
      projectCode: project.code,
      projectName: project.nameThai,
      amount: parsedAmount,
      type: cutoffType,
      reason: cutoffReason.trim() || 'ตัดยอดตรวจสอบบัญชีและลดยอดตามนโยบายบริหารสินทรัพย์ปีงบประมาณ',
      date: new Date().toISOString().split('T')[0],
      executor: cutoffExecutor.trim() || 'นางสาวภัทรนันท์ แสนลิ้ม'
    };

    setProjects(prev => prev.map(p => {
      if (p.id === project.id) {
        const currentDeducted = p.deducted || 0;
        let newBudget = p.budget;
        let newDeducted = currentDeducted;
        if (cutoffType === 'add') {
          newBudget += parsedAmount;
        } else {
          newBudget -= parsedAmount;
          newDeducted += parsedAmount;
        }
        return {
          ...p,
          budget: newBudget,
          deducted: newDeducted
        };
      }
      return p;
    }));

    setTransactions(prev => [newTx, ...prev]);
    setCutoffAmount('');
    setCutoffReason('');
    showToast(`ทำรายการ ${cutoffType === 'add' ? 'เพิ่มงบประมาณ' : 'หักลดยอด'} โครงการ ${project.code} สำเร็จ`, 'success');
  };

  const handleRevertTransaction = (txId: string) => {
    if (!confirm('คุณต้องการยกเลิกรายการนี้และคืนยอดกลับสู่โครงการใช่หรือไม่? การแก้ไขงบประมาณจะถูกดึงกลับสู่อดีตเพื่อความถูกต้อง')) return;
    const tx = transactions.find(t => t.id === txId);
    if (!tx) return;

    setProjects(prev => prev.map(p => {
      if (p.id === tx.projectId) {
        const currentDeducted = p.deducted || 0;
        let newBudget = p.budget;
        let newDeducted = currentDeducted;
        if (tx.type === 'add') {
          newBudget -= tx.amount;
        } else {
          newBudget += tx.amount;
          newDeducted = Math.max(0, newDeducted - tx.amount);
        }
        return {
          ...p,
          budget: newBudget,
          deducted: newDeducted
        };
      }
      return p;
    }));

    setTransactions(prev => prev.filter(t => t.id !== txId));
    showToast('ดึงงบประมาณและยกเลิกรายการตัดยอดเสร็จสมบูรณ์', 'success');
  };

  // --- Banner Background Settings Handlers ---
  const handleUpdateBannerBgType = (type: 'gradient' | 'preset' | 'custom') => {
    setBannerBgType(type);
    localStorage.setItem('banner_bg_type', type);
    showToast(`เปลี่ยนพื้นหลังแบนเนอร์เป็นแบบ: ${type === 'gradient' ? 'ไล่โทนสีเริ่มต้น' : type === 'preset' ? 'รูปภาพคลังตัวเลือก' : 'อัปโหลดภาพหรือระบุ URL'}`, 'success');
  };

  const handleUpdateBannerPreset = (url: string, label: string) => {
    setBannerBgPreset(url);
    localStorage.setItem('banner_bg_preset', url);
    showToast(`เลือกรูปภาพสำเร็จ: ${label}`, 'success');
  };

  const handleUpdateBannerCustomUrl = (url: string) => {
    setBannerBgCustomUrl(url);
    localStorage.setItem('banner_bg_custom_url', url);
  };

  const handleBannerImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2.5 * 1024 * 1024) {
        showToast('ไฟล์ภาพต้องมีขนาดไม่เกิน 2.5MB เพื่อความราบรื่นในการประมวลผล', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setBannerBgCustomUrl(base64String);
        localStorage.setItem('banner_bg_custom_url', base64String);
        setBannerBgType('custom');
        localStorage.setItem('banner_bg_type', 'custom');
        showToast('อัปโหลดรูปภาพแบนเนอร์ใหม่เสร็จสมบูรณ์!', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Web Header Editing Handlers ---
  const openEditHeadersModal = () => {
    setTempSiteTitleEn(siteTitleEn);
    setTempSiteTitleTh(siteTitleTh);
    setTempBannerTitle(bannerTitle);
    setTempBannerSubtitle(bannerSubtitle);
    setTempTabNewsTitle(tabNewsTitle);
    setTempTabProjectsTitle(tabProjectsTitle);
    setTempTabPlanningTitle(tabPlanningTitle);
    setTempTabPersonnelTitle(tabPersonnelTitle);
    setTempTabStatisticsTitle(tabStatisticsTitle);
    setTempTabContactTitle(tabContactTitle);
    setShowEditHeadersModal(true);
  };

  const handleSaveHeaders = (e: React.FormEvent) => {
    e.preventDefault();
    setSiteTitleEn(tempSiteTitleEn);
    setSiteTitleTh(tempSiteTitleTh);
    setBannerTitle(tempBannerTitle);
    setBannerSubtitle(tempBannerSubtitle);
    setTabNewsTitle(tempTabNewsTitle);
    setTabProjectsTitle(tempTabProjectsTitle);
    setTabPlanningTitle(tempTabPlanningTitle);
    setTabPersonnelTitle(tempTabPersonnelTitle);
    setTabStatisticsTitle(tempTabStatisticsTitle);
    setTabContactTitle(tempTabContactTitle);
    
    localStorage.setItem('sesao_site_title_en', tempSiteTitleEn);
    localStorage.setItem('sesao_site_title_th', tempSiteTitleTh);
    localStorage.setItem('sesao_banner_title', tempBannerTitle);
    localStorage.setItem('sesao_banner_subtitle', tempBannerSubtitle);
    localStorage.setItem('sesao_tab_news_title', tempTabNewsTitle);
    localStorage.setItem('sesao_tab_projects_title', tempTabProjectsTitle);
    localStorage.setItem('sesao_tab_planning_title', tempTabPlanningTitle);
    localStorage.setItem('sesao_tab_personnel_title', tempTabPersonnelTitle);
    localStorage.setItem('sesao_tab_statistics_title', tempTabStatisticsTitle);
    localStorage.setItem('sesao_tab_contact_title', tempTabContactTitle);
    
    setShowEditHeadersModal(false);
    showToast('บันทึกการแก้ไขหัวข้อหน้าเว็บเสร็จสมบูรณ์', 'success');
  };

  // --- Export Functions ---
  const handleExportProjectsPDF = () => {
    if (filteredProjects.length === 0) {
      showToast('ไม่มีข้อมูลโครงการให้ส่งออกตามเงื่อนไขการค้นหา', 'error');
      return;
    }

    const content = document.createElement('div');
    content.innerHTML = `
      <div style="font-family: 'Sarabun', sans-serif; padding: 30px; color: #1e293b;">
        <h2 style="text-align: center; color: #00668a; margin-bottom: 5px; font-size: 24px;">รายงานสรุปโครงการตามแผนปฏิบัติการ</h2>
        <p style="text-align: center; color: #64748b; margin-top: 0; font-size: 14px;">ณ วันที่ ${new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        
        <div style="display: flex; justify-content: space-between; margin-top: 30px; margin-bottom: 30px; background-color: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid #e2e8f0;">
          <div style="text-align: center;">
            <div style="font-size: 12px; color: #64748b; margin-bottom: 5px;">จำนวนโครงการทั้งหมด</div>
            <div style="font-size: 20px; font-weight: bold; color: #0f172a;">${filteredProjects.length} โครงการ</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 12px; color: #64748b; margin-bottom: 5px;">งบประมาณรวม</div>
            <div style="font-size: 20px; font-weight: bold; color: #0f172a;">฿${filteredProjects.reduce((acc, p) => acc + p.budget, 0).toLocaleString()}</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 12px; color: #64748b; margin-bottom: 5px;">เบิกจ่ายแล้วสะสม</div>
            <div style="font-size: 20px; font-weight: bold; color: #059669;">฿${filteredProjects.reduce((acc, p) => acc + p.spent, 0).toLocaleString()}</div>
          </div>
          <div style="text-align: center;">
            <div style="font-size: 12px; color: #64748b; margin-bottom: 5px;">คิดเป็นอัตราเบิกจ่าย</div>
            <div style="font-size: 20px; font-weight: bold; color: #ea580c;">${filteredProjects.reduce((acc, p) => acc + p.budget, 0) > 0 ? Math.round((filteredProjects.reduce((acc, p) => acc + p.spent, 0) / filteredProjects.reduce((acc, p) => acc + p.budget, 0)) * 100) : 0}%</div>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
          <thead>
            <tr style="background-color: #00668a; color: white;">
              <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">รหัสโครงการ</th>
              <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: left;">ชื่อโครงการ</th>
              <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: right;">งบประมาณ (บาท)</th>
              <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: right;">เบิกจ่ายแล้ว (บาท)</th>
              <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: center;">สถานะ</th>
            </tr>
          </thead>
          <tbody>
            ${filteredProjects.map(p => `
              <tr style="background-color: ${p.status === 'completed' ? '#f0fdf4' : p.status === 'ongoing' ? '#fffbeb' : '#f8fafc'};">
                <td style="padding: 8px; border: 1px solid #cbd5e1;">${p.code}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: 500;">${p.nameThai}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right;">${p.budget.toLocaleString()}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: right; color: #059669;">${p.spent.toLocaleString()}</td>
                <td style="padding: 8px; border: 1px solid #cbd5e1; text-align: center;">
                  <span style="padding: 4px 8px; border-radius: 9999px; font-size: 10px; 
                    background-color: ${p.status === 'completed' ? '#dcfce7' : p.status === 'ongoing' ? '#fef3c7' : '#e2e8f0'};
                    color: ${p.status === 'completed' ? '#166534' : p.status === 'ongoing' ? '#92400e' : '#475569'};">
                    ${p.status === 'completed' ? 'เสร็จสิ้น' : p.status === 'ongoing' ? 'กำลังดำเนินการ' : 'ยังไม่เริ่ม'}
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    const opt = {
      margin:       10,
      filename:     `รายงานสรุปโครงการ_${new Date().toISOString().split('T')[0]}.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
    };

    html2pdf().set(opt).from(content).save().then(() => {
        showToast('สร้างไฟล์รายงานสรุปโครงการ (PDF) เรียบร้อยแล้ว', 'success');
    });
  };

  const handleExportProjectsCSV = () => {
    if (filteredProjects.length === 0) {
      showToast('ไม่มีข้อมูลโครงการให้ส่งออกตามเงื่อนไขการค้นหา', 'error');
      return;
    }
    const headers = ['รหัสโครงการ (Code)', 'ชื่อโครงการ (ภาษาไทย)', 'ชื่อโครงการ (ภาษาอังกฤษ)', 'งบประมาณจัดตั้ง (Budget)', 'เบิกจ่ายสะสม (Spent)', 'ตัดยอดสะสม (Deducted)', 'งบประมาณสุทธิคงเหลือ', 'สถานะ (Status)', 'หน่วยงานที่รับผิดชอบ (Department)', 'ผู้จัดการโครงการ (Manager)', 'วันที่เริ่มต้น', 'วันที่สิ้นสุด'];
    const rows = filteredProjects.map(p => {
      const statusLabel = p.status === 'completed' ? 'เสร็จสิ้น' : p.status === 'ongoing' ? 'กำลังดำเนินงาน' : p.status === 'cancelled' ? 'ยกเลิกการดำเนินงาน' : 'ยังไม่เริ่มต้น';
      const netRemaining = p.budget - p.spent;
      return [
        p.code,
        p.nameThai,
        p.nameEng,
        p.budget,
        p.spent,
        p.deducted || 0,
        netRemaining,
        statusLabel,
        p.department,
        p.manager,
        p.startDate,
        p.endDate
      ].map(val => `"${String(val).replace(/"/g, '""')}"`).join(',');
    });

    const csvContent = "\uFEFF" + [headers.join(',')].concat(rows).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `ทะเบียนโครงการ_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('ดาวน์โหลดไฟล์ข้อมูลโครงการ (CSV) เรียบร้อยแล้ว', 'success');
  };

  const handleExportDocumentsCSV = () => {
    if (filteredDocuments.length === 0) {
      showToast('ไม่มีข้อมูลเอกสารให้ส่งออกตามเงื่อนไขการค้นหา', 'error');
      return;
    }
    const headers = ['รหัสเอกสาร', 'ชื่อเอกสาร', 'รายละเอียดสาระสังเขป', 'หมวดหมู่ประเภท', 'เวอร์ชั่น', 'ขนาดไฟล์', 'จำนวนดาวน์โหลดสะสม', 'วันที่แก้ไขล่าสุด'];
    const rows = filteredDocuments.map(doc => {
      const categoryLabel = doc.category === 'policy' ? 'นโยบายการศึกษา' : doc.category === 'strategy' ? 'แผนยุทธศาสตร์' : 'คู่มือดำเนินงาน';
      return [
        doc.id,
        doc.title,
        doc.description,
        categoryLabel,
        doc.version,
        doc.fileSize,
        doc.downloadCount,
        doc.updateDate
      ].map(val => `"${String(val).replace(/"/g, '""')}"`).join(',');
    });

    const csvContent = "\uFEFF" + [headers.join(',')].concat(rows).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `คลังเอกสารแผนงาน_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('ดาวน์โหลดไฟล์ข้อมูลเอกสาร (CSV) เรียบร้อยแล้ว', 'success');
  };

  const handlePrintProjectDetail = (proj: Project) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('ไม่สามารถเปิดหน้าต่างพิมพ์ได้ กรุณาอนุญาตโฆษณาป๊อปอัพ', 'error');
      return;
    }

    const netRemaining = proj.budget - proj.spent;
    const statusLabel = proj.status === 'completed' 
      ? 'เสร็จสิ้นโครงการ' 
      : proj.status === 'ongoing' 
      ? 'กำลังดำเนินงาน' 
      : proj.status === 'cancelled'
      ? 'ยกเลิกการดำเนินงาน'
      : 'ยังไม่เริ่มต้น';

    printWindow.document.write(`
      <html>
        <head>
          <title>รายงานข้อมูลโครงการ - ${proj.code}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600;700&display=swap');
            body { 
              font-family: 'Sarabun', 'Helvetica Neue', Arial, sans-serif; 
              padding: 40px; 
              color: #1e293b; 
              line-height: 1.6;
              font-size: 14px;
            }
            .header { 
              text-align: center; 
              margin-bottom: 30px; 
              border-bottom: 3px double #cbd5e1;
              padding-bottom: 20px;
            }
            .header h1 {
              margin: 0;
              font-size: 22px;
              color: #00668a;
            }
            .header h2 {
              margin: 5px 0 0 0;
              font-size: 16px;
              color: #475569;
              font-weight: 500;
            }
            .meta-info {
              text-align: right;
              font-size: 11px;
              color: #94a3b8;
              margin-top: 5px;
            }
            .section-title {
              font-size: 15px;
              font-weight: 700;
              color: #0f172a;
              border-left: 4px solid #00668a;
              padding-left: 10px;
              margin-top: 25px;
              margin-bottom: 12px;
            }
            .grid {
              display: grid;
              grid-template-cols: 1fr 1fr;
              gap: 15px;
              margin-bottom: 20px;
            }
            .card {
              background: #f8fafc;
              border: 1px solid #e2e8f0;
              border-radius: 8px;
              padding: 12px 15px;
            }
            .card-label {
              font-size: 11px;
              color: #64748b;
              font-weight: bold;
              text-transform: uppercase;
              margin-bottom: 4px;
            }
            .card-value {
              font-size: 14px;
              font-weight: 600;
              color: #334155;
            }
            .budget-table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 15px;
              margin-bottom: 25px;
            }
            .budget-table th, .budget-table td {
              border: 1px solid #cbd5e1;
              padding: 10px 12px;
              text-align: left;
            }
            .budget-table th {
              background-color: #f1f5f9;
              font-weight: bold;
              color: #334155;
            }
            .budget-table .number {
              text-align: right;
              font-family: 'Courier New', Courier, monospace;
              font-weight: bold;
            }
            .description-box {
              background-color: #f8fafc;
              border: 1px solid #e2e8f0;
              border-radius: 8px;
              padding: 15px;
              margin-bottom: 30px;
              white-space: pre-line;
            }
            .signatures {
              margin-top: 60px;
              display: grid;
              grid-template-cols: 1fr 1fr;
              gap: 40px;
              text-align: center;
            }
            .signature-line {
              margin-top: 40px;
              border-top: 1px dotted #94a3b8;
              width: 80%;
              margin-left: auto;
              margin-right: auto;
            }
            .signature-title {
              font-size: 12px;
              color: #64748b;
              margin-top: 5px;
            }
            @media print {
              body { padding: 20px; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${siteTitleTh}</h1>
            <h2>รายงานสรุปสารสนเทศรายละเอียดโครงการประจำปีงบประมาณ พ.ศ. 2569</h2>
            <div class="meta-info">พิมพ์เอกสารเมื่อ: ${new Date().toLocaleDateString('th-TH')} เวลา ${new Date().toLocaleTimeString('th-TH')}</div>
          </div>

          <div class="section-title">ข้อมูลทั่วไปของโครงการ (General Information)</div>
          <div class="grid">
            <div class="card" style="grid-column: span 2;">
              <div class="card-label">ชื่อโครงการ (ภาษาไทย)</div>
              <div class="card-value" style="font-size: 16px; color: #0f172a;">${proj.nameThai}</div>
            </div>
            <div class="card" style="grid-column: span 2;">
              <div class="card-label">ชื่อโครงการ (ภาษาอังกฤษ)</div>
              <div class="card-value" style="font-style: italic; font-weight: normal; color: #475569;">${proj.nameEng || '-'}</div>
            </div>
            <div class="card">
              <div class="card-label">รหัสควบคุมโครงการ</div>
              <div class="card-value" style="font-family: monospace; color: #00668a;">${proj.code}</div>
            </div>
            <div class="card">
              <div class="card-label">สถานะการดำเนินงาน</div>
              <div class="card-value">${statusLabel}</div>
            </div>
            <div class="card">
              <div class="card-label">กลุ่มงาน/กลุ่มย่อยเจ้าของเรื่อง</div>
              <div class="card-value">${proj.department}</div>
            </div>
            <div class="card">
              <div class="card-label">ผู้จัดการโครงการ / ผู้ประสานงาน</div>
              <div class="card-value">${proj.manager}</div>
            </div>
            <div class="card">
              <div class="card-label">วันเริ่มต้นโครงการ</div>
              <div class="card-value">${proj.startDate}</div>
            </div>
            <div class="card">
              <div class="card-label">วันสิ้นสุดโครงการ</div>
              <div class="card-value">${proj.endDate}</div>
            </div>
          </div>

          <div class="section-title">งบประมาณและข้อมูลการเบิกจ่าย (Budget & Expenditure)</div>
          <table class="budget-table">
            <thead>
              <tr>
                <th>รายการงบประมาณ</th>
                <th style="text-align: right; width: 200px;">จำนวนเงิน (บาท)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>งบประมาณจัดตั้ง/กรอบอนุมัติหลัก (Original Allocation)</td>
                <td class="number">฿${proj.budget.toLocaleString()}</td>
              </tr>
              <tr>
                <td>ยอดเบิกจ่ายสะสมเสร็จสิ้น (Total Spent)</td>
                <td class="number" style="color: #059669;">฿${proj.spent.toLocaleString()}</td>
              </tr>
              <tr>
                <td>ยอดงบประมาณที่ถูกตัดยอด/หักลดกลางปี (Accumulated Deduction)</td>
                <td class="number" style="color: #e11d48;">฿${(proj.deducted || 0).toLocaleString()}</td>
              </tr>
              <tr style="background-color: #f8fafc; font-weight: bold;">
                <td>งบประมาณคงเหลือพร้อมใช้งานสุทธิ (Net Remaining Budget)</td>
                <td class="number" style="color: #00668a;">฿${netRemaining.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <div class="section-title">วัตถุประสงค์ ผลสัมฤทธิ์ และความจำเป็นของแผนงาน</div>
          <div class="description-box">
            ${proj.description || 'ไม่มีข้อมูลรายละเอียดวัตถุประสงค์เพิ่มเติมบันทึกในระบบ'}
          </div>

          <div class="signatures">
            <div>
              <div class="signature-line"></div>
              <div style="font-weight: bold; margin-top: 10px;">( ${proj.manager} )</div>
              <div class="signature-title">ผู้จัดการแผนงาน / ผู้รายงานข้อมูล</div>
            </div>
            <div>
              <div class="signature-line"></div>
              <div style="font-weight: bold; margin-top: 10px;">( นางสาวภัทรนันท์ แสนลิ้ม )</div>
              <div class="signature-title">ผู้อำนวยการกลุ่มนโยบายและแผน<br>${siteTitleTh}</div>
            </div>
          </div>

          <script>
            window.onload = function() {
              window.print();
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
    showToast('เรียกหน้าต่างพิมพ์โครงการสำเร็จ', 'success');
  };

  // --- Filter and Search logic ---
  const filteredNews = news.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = newsCategoryFilter === 'All' || item.category === newsCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredProjects = projects.filter(proj => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = (
      proj.nameThai.toLowerCase().includes(query) ||
      proj.nameEng.toLowerCase().includes(query) ||
      proj.code.toLowerCase().includes(query) ||
      proj.manager.toLowerCase().includes(query) ||
      proj.department.toLowerCase().includes(query)
    );
    const matchesStatus = projectStatusFilter === 'All' || proj.status === projectStatusFilter;

    if (filterOnlyAlerts) {
      return matchesSearch && matchesStatus && isProjectAlert(proj);
    }
    return matchesSearch && matchesStatus;
  });

  const filteredDocuments = documents.filter(doc => {
    const query = searchDocQuery.toLowerCase();
    const matchesSearch = (
      doc.title.toLowerCase().includes(query) ||
      doc.description.toLowerCase().includes(query) ||
      doc.category.toLowerCase().includes(query) ||
      doc.version.toLowerCase().includes(query)
    );
    const matchesCategory = docCategoryFilter === 'All' || doc.category === docCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const uniquePersonnelDepartments = ['All', ...Array.from(new Set(personnel.map(p => p.department).filter(Boolean)))];

  const filteredPersonnel = personnel.filter(staff => {
    const query = personnelSearchQuery.toLowerCase();
    const matchesSearch = staff.name.toLowerCase().includes(query) || 
                          staff.position.toLowerCase().includes(query) || 
                          staff.department.toLowerCase().includes(query) ||
                          staff.email.toLowerCase().includes(query);
    const matchesDept = personnelDepartmentFilter === 'All' || staff.department === personnelDepartmentFilter;
    return matchesSearch && matchesDept;
  });

  const alertProjects = projects.filter(proj => isProjectAlert(proj));
  const alertCount = alertProjects.length;

  return (
    <div className="min-h-screen bg-[#fbf8ff] flex flex-col font-sans selection:bg-[#00668a] selection:text-white">
      
      {/* --- FLOATING STAFF ACCESS HEADER (IF LOGGED IN) --- */}
      {isLoggedIn && (
        <div className="bg-[#004965] text-white px-4 py-2 text-sm flex justify-between items-center z-50 shadow-md">
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>ลงชื่อเข้าใช้งานในฐานะ: <strong className="text-[#7bd0ff]">ผู้ปฏิบัติงานกลุ่มนโยบายและแผน (Staff Console)</strong></span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => { 
                setEditingProject(null);
                setNewProject({ nameThai: '', nameEng: '', code: '', budget: 500000, spent: 0, status: 'ongoing', department: 'กลุ่มนโยบายและแผน', manager: '', description: '', startDate: '2026-07-01', endDate: '2027-06-30' });
                setShowAddProjectModal(true); 
              }}
              className="bg-[#00668a] hover:bg-[#38bdf8] text-white px-3 py-1 rounded text-xs font-semibold flex items-center gap-1 transition"
            >
              <Plus size={14} /> เพิ่มโครงการ
            </button>
            <button 
              onClick={() => { setShowAddNewsModal(true); }}
              className="bg-[#00668a] hover:bg-[#38bdf8] text-white px-3 py-1 rounded text-xs font-semibold flex items-center gap-1 transition"
            >
              <Plus size={14} /> เผยแพร่ข่าว
            </button>
            <button 
              onClick={() => { setShowAddDocModal(true); }}
              className="bg-[#00668a] hover:bg-[#38bdf8] text-white px-3 py-1 rounded text-xs font-semibold flex items-center gap-1 transition"
            >
              <Plus size={14} /> เพิ่มเอกสาร
            </button>
            <button 
              onClick={openEditHeadersModal}
              className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1 rounded text-xs font-semibold flex items-center gap-1 transition"
            >
              <Edit3 size={14} /> แก้ไขหัวข้อหน้าเว็บ
            </button>
            <div className="h-4 w-px bg-[#3e484f]"></div>
            <button 
              onClick={handleLogout}
              className="text-[#ffdad6] hover:text-[#ba1a1a] flex items-center gap-1 transition text-xs font-semibold"
            >
              <LogOut size={14} /> ออกจากระบบ
            </button>
          </div>
        </div>
      )}

      {/* --- TOAST SYSTEM PANEL --- */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className={`p-4 rounded-xl shadow-lg border pointer-events-auto flex gap-3 items-start ${
                toast.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                  : toast.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-950'
                  : 'bg-[#f4f2fd] border-[#bdc8d1] text-[#00668a]'
              }`}
            >
              {toast.type === 'success' && <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={18} />}
              {toast.type === 'error' && <AlertCircle className="text-rose-600 shrink-0 mt-0.5" size={18} />}
              {toast.type === 'info' && <Info className="text-[#00668a] shrink-0 mt-0.5" size={18} />}
              
              <div className="text-xs font-medium leading-relaxed">{toast.message}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* --- BRAND HEADER NAVBAR --- */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#eeedf7] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo and Seal */}
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => { setCurrentTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              id="brand-logo"
            >
              <div className="h-11 w-11 bg-[#00668a] rounded-xl flex items-center justify-center text-white shadow-md shadow-[#00668a]/10">
                <Building2 size={22} className="stroke-[2.2]" />
              </div>
              <div>
                <h1 className="text-lg font-display font-bold tracking-tight text-[#00668a] flex items-center gap-1 group/header">
                  <span>{siteTitleEn}</span>
                  {isLoggedIn && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                      className="opacity-0 group-hover/header:opacity-100 ml-1 text-amber-500 hover:text-amber-600 transition p-0.5 rounded hover:bg-amber-50"
                      title="แก้ไขหัวข้อหน้าเว็บ"
                    >
                      <Edit3 size={11} />
                    </button>
                  )}
                </h1>
                <p className="text-[10px] font-sans font-medium uppercase tracking-wider text-slate-500 flex items-center gap-1 group/headerTh">
                  <span>{siteTitleTh}</span>
                  {isLoggedIn && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                      className="opacity-0 group-hover/headerTh:opacity-100 ml-1 text-amber-500 hover:text-amber-600 transition p-0.5 rounded hover:bg-amber-50"
                      title="แก้ไขหัวข้อภาษาไทย"
                    >
                      <Edit3 size={9} />
                    </button>
                  )}
                </p>
              </div>
            </div>

            {/* Navigation Menu Links */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {menus.filter(item => item.visible).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => { setCurrentTab(tab.key); setSearchQuery(''); }}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition relative flex items-center gap-1.5 ${
                    currentTab === tab.key 
                      ? 'text-[#00668a] bg-[#00668a]/5 font-bold shadow-sm' 
                      : 'text-[#3e484f] hover:text-[#00668a] hover:bg-slate-50'
                  }`}
                >
                  <span className={currentTab === tab.key ? 'text-[#00668a]' : 'text-[#7c8b96]'}>
                    {getMenuIcon(tab.iconName, 13)}
                  </span>
                  <span>{tab.label}</span>
                  {currentTab === tab.key && (
                    <motion.div 
                      layoutId="activeTabIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#00668a]"
                    />
                  )}
                </button>
              ))}
              
              {/* Quick Settings Icon to customize menu */}
              <button
                onClick={() => setShowMenuConfigModal(true)}
                className="p-1.5 ml-1 text-slate-400 hover:text-[#00668a] hover:bg-slate-50 rounded-lg transition-all"
                title="ปรับแต่งแถบเมนู"
              >
                <Settings size={14} />
              </button>
            </nav>

            {/* Action Buttons: Staff Login */}
            <div className="flex items-center gap-3">
              {!isLoggedIn ? (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-[#00668a] hover:bg-[#004c69] text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm hover:shadow transition flex items-center gap-1.5"
                  id="btn-staff-login"
                >
                  <Lock size={13} />
                  <span>Staff Login</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 bg-[#f4f2fd] border border-[#bdc8d1] px-3 py-1.5 rounded-lg">
                  <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                  <span className="text-[11px] font-bold text-[#00668a]">แผงทำงานเจ้าหน้าที่</span>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* --- MAIN PAGE LAYOUT WRAPPER --- */}
      <main className="flex-grow">
        
        {/* --- TAB CONTENT: HOME PAGE --- */}
        {currentTab === 'home' && (
          <div className="animate-fade-in">
            
            {/* --- HERO BANNER & STATUS PANEL --- */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
              <div className="bg-slate-900 rounded-3xl p-6 md:p-10 text-white relative overflow-hidden shadow-xl shadow-[#00668a]/15 min-h-[340px] flex flex-col justify-between">
                
                {/* Customizable Background Image/Gradient Layer */}
                {bannerBgType === 'gradient' ? (
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00668a] to-[#38bdf8] transition-all duration-500"></div>
                ) : (
                  <>
                    <img 
                      src={bannerBgType === 'preset' ? bannerBgPreset : (bannerBgCustomUrl || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80')} 
                      alt="Banner Background" 
                      className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none brightness-[0.32] saturate-[0.8] contrast-[1.02] transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {/* Dark overlay blend */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#001f2d]/85 to-[#1e3a47]/50 pointer-events-none"></div>
                  </>
                )}

                {/* Visual patterns on background */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/5 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>

                {/* Customize Banner Floating Button */}
                <button
                  onClick={(e) => { e.stopPropagation(); setShowBannerConfig(!showBannerConfig); }}
                  className="absolute top-4 right-4 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white hover:text-sky-200 px-3 py-1.5 rounded-xl border border-white/25 shadow-lg transition flex items-center gap-1.5 text-xs font-semibold"
                  title="ปรับแต่งรูปภาพและสไตล์แบนเนอร์"
                >
                  <Palette size={13} className={showBannerConfig ? "animate-bounce" : ""} />
                  <span>สไตล์แบนเนอร์</span>
                </button>
                
                {/* Top Section of Banner */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10 mb-8 md:mb-12">
                  
                  {/* Left Hero Titles */}
                  <div className="max-w-xl">
                    <h2 className="text-2xl md:text-3.5xl font-display font-bold leading-tight tracking-tight text-white flex items-center gap-1.5 group/bannerTitle">
                      <span>{bannerTitle}</span>
                      {isLoggedIn && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                          className="opacity-0 group-hover/bannerTitle:opacity-100 ml-1 text-amber-400 hover:text-amber-300 transition p-1 rounded hover:bg-white/10"
                          title="แก้ไขหัวข้อแบนเนอร์"
                        >
                          <Edit3 size={14} />
                        </button>
                      )}
                    </h2>
                    <p className="text-white/95 text-xs md:text-sm mt-2 leading-relaxed font-sans max-w-lg font-medium flex items-center gap-1.5 group/bannerSub">
                      <span>{bannerSubtitle}</span>
                      {isLoggedIn && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                          className="opacity-0 group-hover/bannerSub:opacity-100 ml-1 text-amber-400 hover:text-amber-300 transition p-0.5 rounded hover:bg-white/10"
                          title="แก้ไขคำโปรยแบนเนอร์"
                        >
                          <Edit3 size={11} />
                        </button>
                      )}
                    </p>
                  </div>

                  {/* Right Deadline widget */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex flex-col items-center justify-center shrink-0 min-w-[170px] shadow-inner text-center">
                    <span className="text-[10px] font-bold tracking-widest text-[#7bd0ff] uppercase">Next Deadline</span>
                    <span className="text-lg md:text-xl font-bold tracking-tight text-white mt-1">{targetDeadlineStr}</span>
                    <span className="bg-white/15 px-3 py-1 rounded-full text-[10px] font-semibold mt-2 border border-white/10 flex items-center gap-1 text-sky-100">
                      <Clock size={11} /> ในอีก {diffDays} วันทำการ
                    </span>
                  </div>

                </div>

                {/* Bottom Section: 4 Stat Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
                  
                  {/* Stat Card 1: Total Projects */}
                  <div 
                    onClick={() => { setCurrentTab('projects'); }}
                    className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/25 transition cursor-pointer flex flex-col justify-between group shadow-sm"
                  >
                    <div className="flex justify-between items-start">
                      <div className="bg-white/15 p-2 rounded-xl text-white group-hover:scale-110 transition">
                        <ClipboardList size={18} />
                      </div>
                      <ChevronRight size={14} className="text-white/50 opacity-0 group-hover:opacity-100 transition" />
                    </div>
                    <div className="mt-4">
                      <span className="text-white/70 text-[10px] uppercase font-bold tracking-wide block">โครงการ 2569 ทั้งหมด</span>
                      <span className="text-2xl md:text-3xl font-display font-bold text-white block mt-0.5">{totalProjectsCount}</span>
                    </div>
                  </div>

                  {/* Stat Card 2: Completed */}
                  <div 
                    onClick={() => { setCurrentTab('projects'); setSearchQuery(''); }}
                    className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/25 transition cursor-pointer flex flex-col justify-between group shadow-sm"
                  >
                    <div className="flex justify-between items-start">
                      <div className="bg-white/15 p-2 rounded-xl text-white group-hover:scale-110 transition">
                        <CheckCircle2 size={18} />
                      </div>
                      <ChevronRight size={14} className="text-white/50 opacity-0 group-hover:opacity-100 transition" />
                    </div>
                    <div className="mt-4">
                      <span className="text-white/70 text-[10px] uppercase font-bold tracking-wide block">ดำเนินการเสร็จสิ้น</span>
                      <span className="text-2xl md:text-3xl font-display font-bold text-white block mt-0.5">{completedProjectsCount}</span>
                    </div>
                  </div>

                  {/* Stat Card 3: Ongoing */}
                  <div 
                    onClick={() => { setCurrentTab('projects'); }}
                    className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/25 transition cursor-pointer flex flex-col justify-between group shadow-sm"
                  >
                    <div className="flex justify-between items-start">
                      <div className="bg-white/15 p-2 rounded-xl text-white group-hover:scale-110 transition">
                        <Clock size={18} />
                      </div>
                      <ChevronRight size={14} className="text-white/50 opacity-0 group-hover:opacity-100 transition" />
                    </div>
                    <div className="mt-4">
                      <span className="text-white/70 text-[10px] uppercase font-bold tracking-wide block">กำลังดำเนินการ</span>
                      <span className="text-2xl md:text-3xl font-display font-bold text-white block mt-0.5">{ongoingProjectsCount}</span>
                    </div>
                  </div>

                  {/* Stat Card 4: Budget Used */}
                  <div 
                    onClick={() => { setCurrentTab('statistics'); }}
                    className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/25 transition cursor-pointer flex flex-col justify-between group shadow-sm"
                  >
                    <div className="flex justify-between items-start">
                      <div className="bg-white/15 p-2 rounded-xl text-white group-hover:scale-110 transition">
                        <Coins size={18} />
                      </div>
                      <ChevronRight size={14} className="text-white/50 opacity-0 group-hover:opacity-100 transition" />
                    </div>
                    <div className="mt-4">
                      <span className="text-white/70 text-[10px] uppercase font-bold tracking-wide block">งบประมาณที่ใช้</span>
                      <span className="text-2xl md:text-3xl font-display font-bold text-white block mt-0.5">{budgetUtilizationRate}%</span>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* --- BANNER CUSTOMIZATION DRAWER --- */}
            <AnimatePresence>
              {showBannerConfig && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 12, marginBottom: 16 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0, marginBottom: 0 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden"
                >
                  <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-lg shadow-slate-100/50">
                    <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <Palette size={16} className="text-[#00668a]" />
                        <h3 className="font-display font-bold text-slate-800 text-sm">ปรับแต่งรูปภาพและสไตล์แบนเนอร์หลัก</h3>
                      </div>
                      <button 
                        onClick={() => setShowBannerConfig(false)}
                        className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-50 transition"
                      >
                        <X size={15} />
                      </button>
                    </div>

                    {/* Form Controls */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                      
                      {/* Section 1: Choose Style Type */}
                      <div className="space-y-3">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">1. เลือกประเภทพื้นหลัง</label>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={() => handleUpdateBannerBgType('gradient')}
                            className={`p-3 rounded-2xl border text-[11px] font-bold flex flex-col items-center justify-center gap-2 transition ${bannerBgType === 'gradient' ? 'border-[#00668a] bg-[#00668a]/5 text-[#00668a]' : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50'}`}
                          >
                            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-[#00668a] to-[#38bdf8] shadow-inner"></div>
                            <span>ไล่โทนสี</span>
                          </button>
                          
                          <button
                            onClick={() => handleUpdateBannerBgType('preset')}
                            className={`p-3 rounded-2xl border text-[11px] font-bold flex flex-col items-center justify-center gap-2 transition ${bannerBgType === 'preset' ? 'border-[#00668a] bg-[#00668a]/5 text-[#00668a]' : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50'}`}
                          >
                            <div className="w-6 h-6 rounded-lg bg-sky-100 flex items-center justify-center border border-sky-200">
                              <Image size={12} className="text-sky-600" />
                            </div>
                            <span>รูปพรีเซ็ต</span>
                          </button>

                          <button
                            onClick={() => handleUpdateBannerBgType('custom')}
                            className={`p-3 rounded-2xl border text-[11px] font-bold flex flex-col items-center justify-center gap-2 transition ${bannerBgType === 'custom' ? 'border-[#00668a] bg-[#00668a]/5 text-[#00668a]' : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50'}`}
                          >
                            <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center border border-emerald-200">
                              <Plus size={12} className="text-emerald-600" />
                            </div>
                            <span>อัปโหลดเอง</span>
                          </button>
                        </div>
                      </div>

                      {/* Section 2: Presets Selection */}
                      <div className="space-y-3">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">2. รูปภาพตัวเลือกสำหรับแบนเนอร์</label>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { 
                              label: 'สำนักวิชาการ/โรงเรียน', 
                              url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
                              thumb: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=120&q=80'
                            },
                            { 
                              label: 'ห้องทำงานแผนงาน', 
                              url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
                              thumb: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=120&q=80'
                            },
                            { 
                              label: 'ภูมิทัศน์ธรรมชาติภูเขา', 
                              url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
                              thumb: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=120&q=80'
                            },
                            { 
                              label: 'ดิจิทัลวิเคราะห์ข้อมูล', 
                              url: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=600&q=80',
                              thumb: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=120&q=80'
                            },
                          ].map((item, index) => (
                            <button
                              key={index}
                              disabled={bannerBgType !== 'preset'}
                              onClick={() => handleUpdateBannerPreset(item.url, item.label)}
                              className={`p-1.5 rounded-xl border flex items-center gap-1.5 text-left transition relative overflow-hidden group ${bannerBgType !== 'preset' ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'} ${bannerBgType === 'preset' && bannerBgPreset === item.url ? 'border-[#00668a] bg-[#00668a]/5 text-[#00668a]' : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'}`}
                            >
                              <img src={item.thumb} alt={item.label} className="w-8 h-7 rounded-lg object-cover" referrerPolicy="no-referrer" />
                              <span className="text-[10px] font-semibold leading-tight truncate flex-1">{item.label}</span>
                              {bannerBgType === 'preset' && bannerBgPreset === item.url && (
                                <div className="absolute top-1 right-1 bg-[#00668a] text-white p-0.5 rounded-full">
                                  <Check size={8} />
                                </div>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Section 3: Custom URL / File Upload */}
                      <div className="space-y-3">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">3. กำหนดรูปภาพของตนเอง</label>
                        <div className="space-y-2">
                          {/* File input */}
                          <div className="flex items-center gap-2">
                            <label className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 border border-dashed rounded-xl cursor-pointer text-xs font-semibold transition ${bannerBgType === 'custom' ? 'border-[#00668a] bg-[#00668a]/5 text-[#00668a]' : 'border-slate-300 hover:border-slate-400 text-slate-600 bg-white'}`}>
                              <Image size={13} />
                              <span>เลือกรูปภาพจากคอมพิวเตอร์</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                onChange={handleBannerImageUpload} 
                                className="hidden" 
                              />
                            </label>
                          </div>
                          
                          {/* Text Input for custom URL */}
                          <div className="space-y-1">
                            <input
                              type="text"
                              placeholder="หรือระบุ URL รูปภาพอินเทอร์เน็ต..."
                              value={bannerBgCustomUrl.startsWith('data:') ? '' : bannerBgCustomUrl}
                              onChange={(e) => {
                                handleUpdateBannerCustomUrl(e.target.value);
                                if (e.target.value) {
                                  setBannerBgType('custom');
                                  localStorage.setItem('banner_bg_type', 'custom');
                                }
                              }}
                              className="w-full text-xs px-3 py-1.5 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                            />
                            {bannerBgCustomUrl.startsWith('data:') && (
                              <p className="text-[9.5px] text-emerald-600 flex items-center gap-0.5">
                                <Check size={10} /> ใช้รูปภาพที่อัปโหลดส่วนตัวสำเร็จ
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>



            {/* --- NEWS & ANNOUNCEMENTS SECTION (ข่าวสารและประกาศ) --- */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-2 border-b border-slate-100">
                
                {/* Title */}
                <div className="flex items-center gap-2 group/newsTitle">
                  <div className="h-6 w-1.5 bg-[#00668a] rounded-full"></div>
                  <h3 className="text-xl font-display font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{tabNewsTitle}</span>
                    {isLoggedIn && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                        className="opacity-0 group-hover/newsTitle:opacity-100 text-amber-500 hover:text-[#00668a] transition p-0.5 rounded hover:bg-amber-50"
                        title="แก้ไขหัวข้อข่าวสาร"
                      >
                        <Edit3 size={13} />
                      </button>
                    )}
                  </h3>
                </div>

                {/* Category Filtering Chips */}
                <div className="flex items-center gap-2 flex-wrap">
                  {(['All', 'Announcement', 'Policy', 'Report'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setNewsCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                        newsCategoryFilter === cat 
                          ? 'bg-[#00668a] text-white shadow-sm' 
                          : 'bg-[#eeedf7] text-[#3e484f] hover:bg-[#e3e1ec]'
                      }`}
                    >
                      {cat === 'All' ? 'ทั้งหมด' : cat}
                    </button>
                  ))}
                  
                  <button 
                    onClick={() => { setCurrentTab('planning'); }}
                    className="text-xs font-semibold text-[#00668a] hover:text-[#004c69] flex items-center gap-1 ml-2 group transition"
                  >
                    <span>View All News</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>

              {/* News Grid (3 Columns) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredNews.slice(0, 3).map((item) => (
                  <div 
                    key={item.id}
                    className="bg-white rounded-2xl border border-[#eeedf7] hover:border-[#bdc8d1] overflow-hidden flex flex-col justify-between soft-shadow transition-all hover:-translate-y-1 duration-300"
                  >
                    
                    {/* Image and badge */}
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold text-white shadow-md ${
                        item.category === 'Announcement' 
                          ? 'bg-[#00668a]' 
                          : item.category === 'Policy' 
                          ? 'bg-[#855300]' 
                          : 'bg-[#006c49]'
                      }`}>
                        {item.category}
                      </span>
                    </div>

                    {/* Metadata & Description */}
                    <div className="p-5 flex-grow">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 mb-2">
                        <Calendar size={12} />
                        <span>{item.date}</span>
                      </div>
                      
                      <h4 className="text-sm font-display font-bold text-slate-900 leading-snug line-clamp-2 hover:text-[#00668a] transition cursor-pointer"
                          onClick={() => setActiveNewsDetail(item)}>
                        {item.title}
                      </h4>
                      
                      <p className="text-xs text-[#3e484f] leading-relaxed mt-2 line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Action buttons footer */}
                    <div className="px-5 pb-5 pt-2 border-t border-[#eeedf7] bg-[#fbf8ff] flex justify-between items-center">
                      <button 
                        onClick={() => setActiveNewsDetail(item)}
                        className="text-xs font-bold text-[#00668a] hover:text-[#004c69] flex items-center gap-1 group"
                      >
                        <span>Read More</span>
                        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                      <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                        <Eye size={11} /> {item.views} views
                      </span>
                    </div>

                  </div>
                ))}
              </div>

            </section>

            {/* --- POLICY & PLANNING SECTION (นโยบายและแผน) --- */}
            <section className="bg-[#f4f2fd] py-16 border-t border-b border-[#eeedf7]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                                <div className="flex items-center gap-2 mb-10 group/policyTitle">
                  <div className="h-6 w-1.5 bg-[#fea619] rounded-full"></div>
                  <h3 className="text-xl font-display font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{tabPlanningTitle}</span>
                    {isLoggedIn && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                        className="opacity-0 group-hover/policyTitle:opacity-100 text-amber-500 hover:text-[#00668a] transition p-0.5 rounded hover:bg-amber-50"
                        title="แก้ไขหัวข้อนโยบายและแผน"
                      >
                        <Edit3 size={13} />
                      </button>
                    )}
                  </h3>
                </div>

                {/* 3 Columns Grid exactly as shown in screenshot */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Category Block 1: Educational Policy */}
                  <div className="bg-white rounded-2xl border border-[#eeedf7] p-6 soft-shadow flex flex-col justify-between min-h-[380px]">
                    <div>
                      {/* Round Header Icon Container (Blue) */}
                      <div className="h-12 w-12 rounded-xl bg-[#00668a]/10 border border-[#00668a]/20 flex items-center justify-center text-[#00668a] mb-4 shadow-sm">
                        <Award size={22} className="stroke-[2.2]" />
                      </div>
                      
                      <h4 className="text-base font-display font-bold text-slate-900">Educational Policy</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1">
                        Regional directives and national alignment documents.
                      </p>

                      {/* Document List */}
                      <div className="mt-6 flex flex-col gap-3">
                        {documents.filter(d => d.category === 'policy').map((doc) => (
                          <div 
                            key={doc.id}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition group cursor-pointer"
                            onClick={() => setActiveDocDetail(doc)}
                          >
                            <div className="flex items-center gap-2">
                              <FileText className="text-[#00668a] shrink-0" size={16} />
                              <span className="text-xs font-semibold text-slate-700 leading-tight group-hover:text-[#00668a] transition">{doc.title}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDownloadDoc(doc.id, doc.title); }}
                                className="text-slate-400 hover:text-[#00668a] hover:bg-[#00668a]/10 p-1.5 rounded-lg transition"
                                title="ดาวน์โหลดเอกสาร"
                              >
                                <Download size={14} />
                              </button>
                              {isLoggedIn && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleDeleteDoc(doc.id, e); }}
                                  className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition"
                                  title="ลบเอกสาร"
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      <button 
                        onClick={() => { setCurrentTab('planning'); }}
                        className="w-full py-2.5 rounded-xl border border-[#00668a] hover:bg-[#00668a]/5 text-xs font-bold text-[#00668a] transition text-center"
                      >
                        View All
                      </button>
                    </div>
                  </div>

                  {/* Category Block 2: Strategic Plans */}
                  <div className="bg-white rounded-2xl border border-[#eeedf7] p-6 soft-shadow flex flex-col justify-between min-h-[380px]">
                    <div>
                      {/* Round Header Icon Container (Amber) */}
                      <div className="h-12 w-12 rounded-xl bg-[#855300]/10 border border-[#855300]/20 flex items-center justify-center text-[#855300] mb-4 shadow-sm">
                        <TrendingUp size={22} className="stroke-[2.2]" />
                      </div>
                      
                      <h4 className="text-base font-display font-bold text-slate-900">Strategic Plans</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1">

                        Long-term vision and area-specific strategic roadmaps.
                      </p>

                      {/* Document List */}
                      <div className="mt-6 flex flex-col gap-3">
                        {documents.filter(d => d.category === 'strategy').map((doc) => (
                          <div 
                            key={doc.id}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition group cursor-pointer"
                            onClick={() => setActiveDocDetail(doc)}
                          >
                            <div className="flex items-center gap-2">
                              <FileSpreadsheet className="text-[#855300] shrink-0" size={16} />
                              <span className="text-xs font-semibold text-slate-700 leading-tight group-hover:text-[#855300] transition">{doc.title}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDownloadDoc(doc.id, doc.title); }}
                                className="text-slate-400 hover:text-[#855300] hover:bg-[#855300]/10 p-1.5 rounded-lg transition"
                                title="ดาวน์โหลดเอกสาร"
                              >
                                <Download size={14} />
                              </button>
                              {isLoggedIn && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleDeleteDoc(doc.id, e); }}
                                  className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition"
                                  title="ลบเอกสาร"
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      <button 
                        onClick={() => { setCurrentTab('planning'); }}
                        className="w-full py-2.5 rounded-xl border border-[#00668a] hover:bg-[#00668a]/5 text-xs font-bold text-[#00668a] transition text-center"
                      >
                        View All
                      </button>
                    </div>
                  </div>

                  {/* Category Block 3: Operational Manuals */}
                  <div className="bg-white rounded-2xl border border-[#eeedf7] p-6 soft-shadow flex flex-col justify-between min-h-[380px]">
                    <div>
                      {/* Round Header Icon Container (Green) */}
                      <div className="h-12 w-12 rounded-xl bg-[#006c49]/10 border border-[#006c49]/20 flex items-center justify-center text-[#006c49] mb-4 shadow-sm">
                        <BookOpen size={22} className="stroke-[2.2]" />
                      </div>
                      
                      <h4 className="text-base font-display font-bold text-slate-900">Operational Manuals</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1">
                        Standard operating procedures and management guides.
                      </p>

                      {/* Document List */}
                      <div className="mt-6 flex flex-col gap-3">
                        {documents.filter(d => d.category === 'manual').map((doc) => (
                          <div 
                            key={doc.id}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition group cursor-pointer"
                            onClick={() => setActiveDocDetail(doc)}
                          >
                            <div className="flex items-center gap-2">
                              <FileText className="text-[#006c49] shrink-0" size={16} />
                              <span className="text-xs font-semibold text-slate-700 leading-tight group-hover:text-[#006c49] transition">{doc.title}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDownloadDoc(doc.id, doc.title); }}
                                className="text-slate-400 hover:text-[#006c49] hover:bg-[#006c49]/10 p-1.5 rounded-lg transition"
                                title="ดาวน์โหลดเอกสาร"
                              >
                                <Download size={14} />
                              </button>
                              {isLoggedIn && (
                                <button
                                  onClick={(e) => { e.stopPropagation(); handleDeleteDoc(doc.id, e); }}
                                  className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition"
                                  title="ลบเอกสาร"
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      <button 
                        onClick={() => { setCurrentTab('planning'); }}
                        className="w-full py-2.5 rounded-xl border border-[#00668a] hover:bg-[#00668a]/5 text-xs font-bold text-[#00668a] transition text-center"
                      >
                        View All
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </section>

          </div>
        )}

                {/* --- TAB CONTENT: PERSONNEL DIRECTORY (บุคลากร) --- */}
        {currentTab === 'personnel' && (
          <div className="relative bg-slate-50 py-16 border-t border-slate-200 overflow-hidden animate-fade-in">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#00668a]/5 rounded-full blur-3xl"></div>
              <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#00668a]/5 rounded-full blur-3xl"></div>
              <div className="absolute top-[40%] left-[60%] w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center max-w-xl mx-auto mb-12 group/personnelTitle">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 flex items-center justify-center gap-2">
                  <span>{tabPersonnelTitle}</span>
                  {isLoggedIn && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                      className="opacity-0 group-hover/personnelTitle:opacity-100 text-amber-500 hover:text-[#00668a] transition p-1.5 rounded-lg hover:bg-amber-50 shadow-sm border border-transparent hover:border-amber-200"
                      title="แก้ไขหัวข้อบุคลากร"
                    >
                      <Edit3 size={14} />
                    </button>
                  )}
                </h2>
                <p className="text-xs md:text-sm text-slate-500 mt-3 leading-relaxed">
                  รายนามคณะผู้บริหาร ข้าราชการครู และบุคลากรทางการศึกษา กลุ่มนโยบายและแผน {siteTitleTh}
                </p>
                {isLoggedIn && (
                  <div className="mt-6 flex justify-center">
                    <button
                      onClick={handleAddPersonnelClick}
                      className="bg-[#00668a] hover:bg-[#004c69] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-1.5"
                    >
                      <Plus size={14} />
                      เพิ่มข้อมูลบุคลากร
                    </button>
                  </div>
                )}
              </div>

              {/* Personnel Search and Filter */}
              <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
                <div className="relative w-full md:w-80">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    placeholder="ค้นหาชื่อ, ตำแหน่ง, อีเมล..."
                    value={personnelSearchQuery}
                    onChange={(e) => setPersonnelSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-[#bdc8d1] rounded-xl focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 outline-none transition shadow-sm"
                  />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">กลุ่มงาน/หน่วยงาน:</span>
                  <select
                    value={personnelDepartmentFilter}
                    onChange={(e) => setPersonnelDepartmentFilter(e.target.value)}
                    className="w-full md:w-auto px-4 py-2 text-xs font-medium bg-white border border-[#bdc8d1] rounded-xl focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 outline-none transition text-slate-700 shadow-sm"
                  >
                    {uniquePersonnelDepartments.map(dept => (
                      <option key={dept} value={dept}>{dept === 'All' ? 'ทั้งหมด' : dept}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Personnel Grid */}
              <Reorder.Group 
                axis="y"
                values={filteredPersonnel}
                onReorder={(newOrder) => {
                  // Only allow reorder if no filters are active
                  if (personnelSearchQuery === '' && personnelDepartmentFilter === 'All') {
                    setPersonnel(newOrder);
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredPersonnel.map((staff) => (
                  <PersonnelCardItem
                    key={staff.id}
                    staff={staff}
                    isLoggedIn={isLoggedIn}
                    isDragEnabled={isLoggedIn && personnelSearchQuery === '' && personnelDepartmentFilter === 'All'}
                    onEdit={handleEditPersonnelClick}
                    onDelete={handleDeletePersonnel}
                  />
                ))}
              </Reorder.Group>
            </div>
          </div>
        )}

        {/* --- TAB CONTENT: PROJECTS INTERACTIVE DASHBOARD (โครงการ) --- */}
        {currentTab === 'projects' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div className="group/projectsTitle">
                <h2 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-1.5">
                  <span>{tabProjectsTitle}</span>
                  {isLoggedIn && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                      className="opacity-0 group-hover/projectsTitle:opacity-100 text-amber-500 hover:text-[#00668a] transition p-0.5 rounded hover:bg-amber-50"
                      title="แก้ไขหัวข้อโครงการ"
                    >
                      <Edit3 size={13} />
                    </button>
                  )}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  ติดตามผลสัมฤทธิ์ การเบิกจ่ายงบประมาณแผ่นดิน และสถานะของโครงการทั้งหมดในแผนปฏิบัติการ
                </p>
              </div>

              {/* Add Project Button (Unlocked for admin / staff) */}
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-grow md:flex-grow-0">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    placeholder="ค้นหาชื่อโครงการ/รหัส/ผู้จัดการ..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full md:w-64 pl-9 pr-4 py-2 text-xs bg-white border border-[#bdc8d1] rounded-xl focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 outline-none transition"
                  />
                </div>

                <button
                  onClick={handleExportProjectsPDF}
                  className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition flex items-center gap-1.5 shrink-0"
                  title="ส่งออกรายงานสรุปโครงการเป็นไฟล์ PDF"
                >
                  <Printer size={14} />
                  <span>ส่งออก PDF</span>
                </button>

                <button
                  onClick={handleExportProjectsCSV}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition flex items-center gap-1.5 shrink-0"
                  title="ส่งออกรายการโครงการที่ถูกกรองเป็นไฟล์ CSV"
                >
                  <FileSpreadsheet size={14} />
                  <span>ส่งออก CSV ({filteredProjects.length})</span>
                </button>

                {isLoggedIn && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowImportProjectModal(true)}
                      className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition flex items-center gap-1.5 shrink-0"
                      title="นำเข้าโครงการจากไฟล์ JSON หรือ CSV"
                    >
                      <Upload size={14} />
                      <span>นำเข้าจากไฟล์</span>
                    </button>
                    <button
                      onClick={() => {
                        setEditingProject(null);
                        setNewProject({ nameThai: '', nameEng: '', code: '', budget: 500000, spent: 0, status: 'ongoing', department: 'กลุ่มนโยบายและแผน', manager: '', description: '', startDate: '2026-07-01', endDate: '2027-06-30' });
                        setShowAddProjectModal(true);
                      }}
                      className="bg-[#00668a] hover:bg-[#004c69] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition flex items-center gap-1 shrink-0"
                    >
                      <Plus size={14} />
                      <span>เพิ่มโครงการใหม่</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Project Alert Center Banner */}
            {alertCount > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-3 bg-amber-500 text-white rounded-xl shadow-md shadow-amber-500/20">
                    <AlertCircle size={20} className="animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
                      ระบบตรวจพบโครงการ ปีงบประมาณ 2569 ที่มีความเสี่ยงล่าช้า ({alertCount} รายการ)
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      มีโครงการ ปีงบประมาณ 2569 ที่กำลังดำเนินการแต่ยังเบิกจ่ายงบประมาณไม่ถึง 50% และสัญญาใกล้สิ้นสุดหรือเกินกำหนดสัญญาแล้ว (ภายใน 30 วัน) โปรดตรวจสอบประสิทธิภาพการดำเนินงานและการเบิกจ่าย
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 w-full md:w-auto justify-end shrink-0">
                  <button
                    onClick={() => setFilterOnlyAlerts(!filterOnlyAlerts)}
                    className={`text-xs font-bold px-4 py-2.5 rounded-xl transition duration-200 flex items-center gap-1.5 shadow-sm ${
                      filterOnlyAlerts
                        ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/10'
                        : 'bg-white hover:bg-slate-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    <AlertCircle size={14} />
                    <span>
                      {filterOnlyAlerts ? 'แสดงทุกโครงการ' : `ดูเฉพาะโครงการที่มีความเสี่ยง (${alertCount})`}
                    </span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Project Status Tabs */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <button
                onClick={() => setProjectStatusFilter('All')}
                className={`px-4 py-2 rounded-xl text-[11px] font-bold transition shadow-sm ${
                  projectStatusFilter === 'All' 
                    ? 'bg-slate-800 text-white border border-slate-800' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                ทั้งหมด ({projects.length})
              </button>
              
              <button
                onClick={() => setProjectStatusFilter('ongoing')}
                className={`px-4 py-2 rounded-xl text-[11px] font-bold transition shadow-sm flex items-center gap-1.5 ${
                  projectStatusFilter === 'ongoing' 
                    ? 'bg-amber-500 text-white border border-amber-500' 
                    : 'bg-white text-amber-700 border border-amber-200 hover:bg-amber-50'
                }`}
              >
                กำลังดำเนินการ ({projects.filter(p => p.status === 'ongoing').length})
              </button>
              <button
                onClick={() => setProjectStatusFilter('not_started')}
                className={`px-4 py-2 rounded-xl text-[11px] font-bold transition shadow-sm flex items-center gap-1.5 ${
                  projectStatusFilter === 'not_started' 
                    ? 'bg-slate-500 text-white border border-slate-500' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                ยังไม่เริ่ม ({projects.filter(p => p.status === 'not_started').length})
              </button>
              <button
                onClick={() => setProjectStatusFilter('completed')}
                className={`px-4 py-2 rounded-xl text-[11px] font-bold transition shadow-sm flex items-center gap-1.5 ${
                  projectStatusFilter === 'completed' 
                    ? 'bg-emerald-600 text-white border border-emerald-600' 
                    : 'bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50'
                }`}
              >
                เสร็จสิ้น ({projects.filter(p => p.status === 'completed').length})
              </button>
              <button
                onClick={() => setProjectStatusFilter('cancelled')}
                className={`px-4 py-2 rounded-xl text-[11px] font-bold transition shadow-sm flex items-center gap-1.5 ${
                  projectStatusFilter === 'cancelled' 
                    ? 'bg-rose-600 text-white border border-rose-600' 
                    : 'bg-white text-rose-700 border border-rose-200 hover:bg-rose-50'
                }`}
              >
                ยกเลิกการดำเนินงาน ({projects.filter(p => p.status === 'cancelled').length})
              </button>
            </div>

            {/* Interactive Spreadsheet-Style Grid */}
            <div className="bg-white rounded-2xl border border-[#eeedf7] overflow-hidden soft-shadow">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  
                  <thead>
                    <tr className="bg-[#fbf8ff] border-b border-[#eeedf7] text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="p-4 pl-6">รหัสโครงการ</th>
                      <th className="p-4">ชื่อโครงการ (Thai / English)</th>
                      <th className="p-4">งบประมาณโครงการ</th>
                      <th className="p-4">งบที่เบิกจ่ายแล้ว</th>
                      <th className="p-4">ประสิทธิภาพการใช้เงิน</th>
                      <th className="p-4">ผู้รับผิดชอบ</th>
                      <th className="p-4 text-center">สถานะ</th>
                      {isLoggedIn && (
                        <th className="p-4 pr-6 text-center w-20">จัดการ</th>
                      )}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#eeedf7] text-xs">
                    {filteredProjects.length > 0 ? (
                      filteredProjects.map((proj) => {
                        const ratio = proj.budget > 0 ? Math.round((proj.spent / proj.budget) * 100) : 0;
                        const isAlert = isProjectAlert(proj);
                        return (
                          <tr 
                            key={proj.id}
                            className={`transition cursor-pointer ${
                              isAlert 
                                ? 'bg-amber-50/40 hover:bg-amber-50/80 border-l-4 border-amber-500' 
                                : 'hover:bg-slate-50 border-l-4 border-transparent'
                            }`}
                            onClick={() => setActiveProjectDetail(proj)}
                          >
                            {/* Code */}
                            <td className="p-4 pl-6 font-mono text-[11px] font-semibold text-slate-500">
                              {proj.code}
                            </td>

                            {/* Titles */}
                            <td className="p-4 max-w-sm">
                              <h5 className="font-semibold text-slate-900 leading-snug">{proj.nameThai}</h5>
                              <p className="text-[10px] text-slate-400 mt-0.5 font-sans leading-tight italic">{proj.nameEng}</p>
                              {isAlert && (
                                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-amber-800 bg-amber-100/60 border border-amber-200 rounded-lg px-2.5 py-1 w-fit font-semibold shadow-sm animate-pulse-subtle">
                                  <AlertCircle size={12} className="text-amber-600 shrink-0" />
                                  <span>
                                    {getDaysRemaining(proj.endDate) < 0 
                                      ? `ความเสี่ยงสูง: เกินกำหนดสัญญามาแล้ว ${Math.abs(getDaysRemaining(proj.endDate))} วัน`
                                      : `ความเสี่ยง: สัญญาเหลือเพียง ${getDaysRemaining(proj.endDate)} วัน`} 
                                    (เบิกจ่าย {ratio}%)
                                  </span>
                                </div>
                              )}
                            </td>

                            {/* Budget */}
                            <td className="p-4 font-semibold text-slate-700">
                              <div>฿{proj.budget.toLocaleString()}</div>
                              {proj.deducted && proj.deducted > 0 ? (
                                <div className="text-[9px] text-rose-600 bg-rose-50 border border-rose-100 rounded px-1.5 py-0.5 font-bold inline-flex items-center gap-0.5 mt-1">
                                  <span>หักยอด: ฿{proj.deducted.toLocaleString()}</span>
                                </div>
                              ) : null}
                            </td>

                            {/* Spent */}
                            <td className="p-4 text-slate-600">
                              ฿{proj.spent.toLocaleString()}
                            </td>

                            {/* Percent Progress */}
                            <td className="p-4 min-w-[130px]">
                              <div className="flex items-center gap-2">
                                <div className="w-16 bg-slate-100 rounded-full h-2 overflow-hidden">
                                  <div 
                                    className={`h-full rounded-full ${
                                      ratio >= 100 ? 'bg-emerald-500' : ratio > 50 ? 'bg-amber-400' : 'bg-sky-400'
                                    }`}
                                    style={{ width: `${Math.min(ratio, 100)}%` }}
                                  ></div>
                                </div>
                                <span className="font-mono text-[10px] text-slate-500 font-bold">{ratio}%</span>
                              </div>
                            </td>

                            {/* Manager */}
                            <td className="p-4 text-slate-600 font-medium">
                              {proj.manager}
                            </td>

                            {/* Status Pill */}
                            <td className="p-4 text-center">
                              <span className={`inline-flex px-2 py-1 rounded-full text-[9px] font-bold ${
                                proj.status === 'completed'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : proj.status === 'ongoing'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : proj.status === 'cancelled'
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                  : 'bg-slate-100 text-slate-600 border border-slate-200'
                              }`}>
                                {proj.status === 'completed' ? 'เสร็จสิ้น' : proj.status === 'ongoing' ? 'กำลังดำเนินการ' : proj.status === 'cancelled' ? 'ยกเลิก' : 'ยังไม่เริ่ม'}
                              </span>
                            </td>

                            {/* Actions */}
                            {isLoggedIn && (
                              <td className="p-4 pr-6 text-center flex items-center justify-center gap-1">
                                <button
                                  onClick={(e) => handleEditProjectClick(proj, e)}
                                  className="p-1.5 text-slate-400 hover:text-[#00668a] hover:bg-slate-50 rounded-md transition"
                                  title="แก้ไขโครงการ"
                                >
                                  <Edit3 size={16} />
                                </button>
                                <button
                                  onClick={(e) => handleDeleteProject(proj.id, e)}
                                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"
                                  title="ลบโครงการ"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            )}
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={isLoggedIn ? 8 : 7} className="p-10 text-center text-slate-400">
                          ไม่พบข้อมูลโครงการที่ตรงกับคำค้นหา
                        </td>
                      </tr>
                    )}
                  </tbody>

                </table>
              </div>
            </div>

          </div>
        )}

        {/* --- TAB CONTENT: DOCUMENT PLANNING PORTAL (นโยบายและแผน) --- */}
        {currentTab === 'planning' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
            
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-10 border-b border-slate-200/60 pb-6">
              <div className="group/planningTitle">
                <h2 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-1.5">
                  <span>{tabPlanningTitle}</span>
                  {isLoggedIn && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                      className="opacity-0 group-hover/planningTitle:opacity-100 text-amber-500 hover:text-[#00668a] transition p-0.5 rounded hover:bg-amber-50"
                      title="แก้ไขหัวข้อคลังเอกสาร"
                    >
                      <Edit3 size={13} />
                    </button>
                  )}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  ศูนย์รวมยุทธศาสตร์ นโยบายจุดเน้น กระทรวงศึกษาธิการ และคลังแผนงาน/หนังสือราชการกลุ่มงานนโยบายและแผน
                </p>
              </div>

            </div>



            {/* Sub-view 2: Document Vault */}
            {true && (
              <div className="space-y-6 animate-fade-in">
                {/* Search & Action Panel */}
                <div className="bg-white border border-[#eeedf7] rounded-3xl p-5 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="relative w-full md:w-96 flex-grow max-w-md">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
                      <Search size={14} />
                    </span>
                    <input
                      type="text"
                      placeholder="ค้นหาชื่อเอกสาร/รายละเอียด/เวอร์ชั่น..."
                      value={searchDocQuery}
                      onChange={(e) => setSearchDocQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 text-xs bg-[#f8fafc] border border-[#bdc8d1] rounded-2xl focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 outline-none transition"
                    />
                  </div>

                  <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                    <button
                      onClick={handleExportDocumentsCSV}
                      className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-sm hover:shadow transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                      title="ส่งออกคลังเอกสารที่เลือกเป็นไฟล์ CSV"
                    >
                      <FileSpreadsheet size={14} />
                      <span>ส่งออก CSV ({filteredDocuments.length})</span>
                    </button>

                    {isLoggedIn && (
                      <button
                        onClick={() => setShowAddDocModal(true)}
                        className="w-full md:w-auto bg-[#00668a] hover:bg-[#004c69] text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-sm hover:shadow transition flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                      >
                        <Plus size={14} />
                        <span>เพิ่มเอกสารใหม่</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-200/60 max-w-max">
                  <button
                    onClick={() => setDocCategoryFilter('All')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      docCategoryFilter === 'All'
                        ? 'bg-[#00668a] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span>ทั้งหมด ({documents.length})</span>
                  </button>
                  <button
                    onClick={() => setDocCategoryFilter('policy')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      docCategoryFilter === 'policy'
                        ? 'bg-[#00668a] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Award size={14} />
                    <span>นโยบายการศึกษา ({documents.filter(d => d.category === 'policy').length})</span>
                  </button>
                  <button
                    onClick={() => setDocCategoryFilter('strategy')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      docCategoryFilter === 'strategy'
                        ? 'bg-[#00668a] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <TrendingUp size={14} />
                    <span>แผนยุทธศาสตร์ ({documents.filter(d => d.category === 'strategy').length})</span>
                  </button>
                  <button
                    onClick={() => setDocCategoryFilter('manual')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                      docCategoryFilter === 'manual'
                        ? 'bg-[#00668a] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen size={14} />
                    <span>คู่มือการดำเนินงาน ({documents.filter(d => d.category === 'manual').length})</span>
                  </button>
                </div>

                {/* Detailed Documents Categories grid */}
                <div className={`grid grid-cols-1 ${
                  docCategoryFilter === 'All' 
                    ? 'md:grid-cols-3' 
                    : 'md:grid-cols-1 max-w-3xl mx-auto w-full'
                } gap-8`}>
                  
                  {/* Category 1: Policy */}
                  {(docCategoryFilter === 'All' || docCategoryFilter === 'policy') && (
                    <div className="bg-white rounded-2xl border border-[#eeedf7] p-5 soft-shadow">
                      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
                        <div className="p-1.5 rounded-lg bg-[#00668a]/10 text-[#00668a]">
                          <Award size={16} />
                        </div>
                        <h3 className="font-display font-bold text-slate-900 text-sm">Educational Policy (นโยบายการศึกษา)</h3>
                      </div>

                      <div className="flex flex-col gap-3">
                        {filteredDocuments.filter(d => d.category === 'policy').map(doc => (
                          <div 
                            key={doc.id}
                            className="p-4 rounded-xl border border-slate-100 hover:border-[#00668a]/30 hover:bg-slate-50 transition cursor-pointer"
                            onClick={() => setActiveDocDetail(doc)}
                          >
                            <div className="flex justify-between items-start">
                              <h4 className="font-semibold text-slate-900 text-xs leading-snug pr-2">{doc.title}</h4>
                              {isLoggedIn && (
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    onClick={(e) => handleEditDocClick(doc, e)}
                                    className="p-1 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded transition"
                                    title="แก้ไขเอกสาร"
                                  >
                                    <Edit3 size={12} />
                                  </button>
                                  <button
                                    onClick={(e) => handleDeleteDoc(doc.id, e)}
                                    className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                                    title="ลบเอกสาร"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">{doc.description}</p>
                            
                            <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400 font-medium">
                              <span>ขนาด: {doc.fileSize} | เวอรชั่น: {doc.version}</span>
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDownloadDoc(doc.id, doc.title); }}
                                className="text-[#00668a] hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
                              >
                                <Download size={10} /> ดาวน์โหลด ({doc.downloadCount})
                              </button>
                            </div>
                          </div>
                        ))}
                        {filteredDocuments.filter(d => d.category === 'policy').length === 0 && (
                          <p className="text-xs text-slate-400 text-center py-6">ไม่มีเอกสารนโยบายที่ตรงกับการค้นหา</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Category 2: Strategy */}
                  {(docCategoryFilter === 'All' || docCategoryFilter === 'strategy') && (
                    <div className="bg-white rounded-2xl border border-[#eeedf7] p-5 soft-shadow">
                      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
                        <div className="p-1.5 rounded-lg bg-[#855300]/10 text-[#855300]">
                          <TrendingUp size={16} />
                        </div>
                        <h3 className="font-display font-bold text-slate-900 text-sm">Strategic Plans (แผนยุทธศาสตร์)</h3>
                      </div>

                      <div className="flex flex-col gap-3">
                        {filteredDocuments.filter(d => d.category === 'strategy').map(doc => (
                          <div 
                            key={doc.id}
                            className="p-4 rounded-xl border border-slate-100 hover:border-[#855300]/30 hover:bg-slate-50 transition cursor-pointer"
                            onClick={() => setActiveDocDetail(doc)}
                          >
                            <div className="flex justify-between items-start">
                              <h4 className="font-semibold text-slate-900 text-xs leading-snug pr-2">{doc.title}</h4>
                              {isLoggedIn && (
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    onClick={(e) => handleEditDocClick(doc, e)}
                                    className="p-1 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded transition"
                                    title="แก้ไขเอกสาร"
                                  >
                                    <Edit3 size={12} />
                                  </button>
                                  <button
                                    onClick={(e) => handleDeleteDoc(doc.id, e)}
                                    className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                                    title="ลบเอกสาร"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">{doc.description}</p>
                            
                            <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400 font-medium">
                              <span>ขนาด: {doc.fileSize} | เวอรชั่น: {doc.version}</span>
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDownloadDoc(doc.id, doc.title); }}
                                className="text-[#855300] hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
                              >
                                <Download size={10} /> ดาวน์โหลด ({doc.downloadCount})
                              </button>
                            </div>
                          </div>
                        ))}
                        {filteredDocuments.filter(d => d.category === 'strategy').length === 0 && (
                          <p className="text-xs text-slate-400 text-center py-6">ไม่มีแผนยุทธศาสตร์ที่ตรงกับการค้นหา</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Category 3: Manuals */}
                  {(docCategoryFilter === 'All' || docCategoryFilter === 'manual') && (
                    <div className="bg-white rounded-2xl border border-[#eeedf7] p-5 soft-shadow">
                      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
                        <div className="p-1.5 rounded-lg bg-[#006c49]/10 text-[#006c49]">
                          <BookOpen size={16} />
                        </div>
                        <h3 className="font-display font-bold text-slate-900 text-sm">Operational Manuals (คู่มือการดำเนินงาน)</h3>
                      </div>

                      <div className="flex flex-col gap-3">
                        {filteredDocuments.filter(d => d.category === 'manual').map(doc => (
                          <div 
                            key={doc.id}
                            className="p-4 rounded-xl border border-slate-100 hover:border-[#006c49]/30 hover:bg-slate-50 transition cursor-pointer"
                            onClick={() => setActiveDocDetail(doc)}
                          >
                            <div className="flex justify-between items-start">
                              <h4 className="font-semibold text-slate-900 text-xs leading-snug pr-2">{doc.title}</h4>
                              {isLoggedIn && (
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    onClick={(e) => handleEditDocClick(doc, e)}
                                    className="p-1 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded transition"
                                    title="แก้ไขเอกสาร"
                                  >
                                    <Edit3 size={12} />
                                  </button>
                                  <button
                                    onClick={(e) => handleDeleteDoc(doc.id, e)}
                                    className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                                    title="ลบเอกสาร"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">{doc.description}</p>
                            
                            <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400 font-medium">
                              <span>ขนาด: {doc.fileSize} | เวอรชั่น: {doc.version}</span>
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDownloadDoc(doc.id, doc.title); }}
                                className="text-[#006c49] hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
                              >
                                <Download size={10} /> ดาวน์โหลด ({doc.downloadCount})
                              </button>
                            </div>
                          </div>
                        ))}
                        {filteredDocuments.filter(d => d.category === 'manual').length === 0 && (
                          <p className="text-xs text-slate-400 text-center py-6">ไม่มีคู่มือการดำเนินงานที่ตรงกับการค้นหา</p>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}

          </div>
        )}

        {/* --- TAB CONTENT: STATISTICS INTERACTIVE CHARTS (สถิติ) --- */}
        {currentTab === 'statistics' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
            <div className="mb-8 group/statisticsTitle">
              <h2 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-1.5">
                <span>{tabStatisticsTitle}</span>
                {isLoggedIn && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                    className="opacity-0 group-hover/statisticsTitle:opacity-100 text-amber-500 hover:text-[#00668a] transition p-0.5 rounded hover:bg-amber-50"
                    title="แก้ไขหัวข้อสถิติ"
                  >
                    <Edit3 size={13} />
                  </button>
                )}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                วิเคราะห์โครงสร้างงบประมาณ ปีงบประมาณ 2569 การจำแนกโครงการตามสถานะดำเนินการ และอัตราความสำเร็จในเชิงประจักษ์
              </p>
            </div>

            {/* Analytical Charts Grid using high fidelity custom SVGs */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Chart 1: Project Status Doughnut Chart */}
              <div className="bg-white rounded-2xl border border-[#eeedf7] p-6 soft-shadow flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-4">
                    <PieChart size={14} className="text-[#00668a]" />
                    <span>สถานะของโครงการ 2569 ทั้งหมด (Project Status Share)</span>
                  </h4>
                  
                  {/* Custom High Quality SVG Donut Chart */}
                  <div className="flex items-center justify-center py-6">
                    <div className="relative">
                      <svg width="180" height="180" viewBox="0 0 100 100" className="transform -rotate-90">
                        {/* Completed ring */}
                        <circle cx="50" cy="50" r="38" fill="none" stroke="#e3e1ec" strokeWidth="12" />
                        <circle cx="50" cy="50" r="38" fill="none" stroke="#006c49" strokeWidth="12" 
                                strokeDasharray="238.76" strokeDashoffset={`${238.76 - (238.76 * (totalProjectsCount > 0 ? completedProjectsCount / totalProjectsCount : 0))}`} />
                        {/* Ongoing ring */}
                        <circle cx="50" cy="50" r="26" fill="none" stroke="#eeedf7" strokeWidth="10" />
                        <circle cx="50" cy="50" r="26" fill="none" stroke="#fea619" strokeWidth="10"
                                strokeDasharray="163.36" strokeDashoffset={`${163.36 - (163.36 * (totalProjectsCount > 0 ? ongoingProjectsCount / totalProjectsCount : 0))}`} />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">สำเร็จแล้ว</span>
                        <span className="text-xl font-bold text-[#006c49] leading-none">
                          {totalProjectsCount > 0 ? Math.round((completedProjectsCount / totalProjectsCount) * 100) : 0}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 flex justify-between text-[10px] text-slate-500 font-semibold gap-2">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#006c49]"></span>
                    <span>เสร็จสิ้น ({completedProjectsCount})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#fea619]"></span>
                    <span>กำลังดำเนินงาน ({ongoingProjectsCount})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#bdc8d1]"></span>
                    <span>ยังไม่เริ่ม ({totalProjectsCount - completedProjectsCount - ongoingProjectsCount})</span>
                  </div>
                </div>
              </div>

              {/* Chart 2: Budget Allocated by Department (Dynamic Grouped Bar Chart & Infographic) */}
              <div className="bg-white rounded-3xl border border-[#eeedf7] p-6 shadow-sm flex flex-col justify-between lg:col-span-2 space-y-6">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <h4 className="text-sm font-display font-bold text-slate-800 flex items-center gap-2">
                        <BarChart3 size={16} className="text-[#00668a] stroke-[2.5]" />
                        <span>งบประมาณจัดสรรรายกลุ่มงาน 2569</span>
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        คำนวณและแสดงผลแบบเรียลไทม์สอดคล้องกับฐานข้อมูลโครงการ 2569
                      </p>
                    </div>
                    {/* View Switcher toggle */}
                    <div className="flex bg-slate-100 p-1 rounded-xl self-start sm:self-center border border-slate-200/50 shrink-0">
                      <button
                        onClick={() => setBudgetViewMode('chart')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                          budgetViewMode === 'chart'
                            ? 'bg-white text-[#00668a] shadow-sm'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <BarChart3 size={12} />
                        กราฟแท่ง
                      </button>
                      <button
                        onClick={() => setBudgetViewMode('infographic')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                          budgetViewMode === 'infographic'
                            ? 'bg-white text-[#00668a] shadow-sm'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <Eye size={12} />
                        อินโฟกราฟฟิค
                      </button>
                    </div>
                  </div>

                  {/* Dynamic KPI Infographic Cards (Always visible) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                    {/* KPI 1 */}
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-100 p-3 rounded-2xl flex items-start gap-2.5">
                      <div className="h-8 w-8 rounded-lg bg-[#00668a]/10 text-[#00668a] flex items-center justify-center shrink-0">
                        <Building2 size={16} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">กลุ่มงานทั้งหมด</span>
                        <span className="text-sm font-bold text-slate-800 block mt-0.5">{departmentsData.length} กลุ่มงาน</span>
                        <span className="text-[9px] text-[#00668a] font-semibold block mt-0.5">เฉลี่ย ฿{(departmentsData.length > 0 ? Math.round(totalBudget / departmentsData.length) : 0).toLocaleString()} / กลุ่ม</span>
                      </div>
                    </div>

                    {/* KPI 2 */}
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-100 p-3 rounded-2xl flex items-start gap-2.5">
                      <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <Coins size={16} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">ได้รับจัดสรรสูงสุด</span>
                        <span className="text-xs font-bold text-slate-800 block mt-0.5 truncate" title={highestBudgetDept?.name || 'ไม่มีข้อมูล'}>
                          {highestBudgetDept ? highestBudgetDept.name : 'ไม่มีข้อมูล'}
                        </span>
                        <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">
                          ฿{highestBudgetDept ? highestBudgetDept.budget.toLocaleString() : 0}
                        </span>
                      </div>
                    </div>

                    {/* KPI 3 */}
                    <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-100 p-3 rounded-2xl flex items-start gap-2.5">
                      <div className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                        <TrendingUp size={16} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">การใช้จ่ายสูงสุด</span>
                        <span className="text-xs font-bold text-slate-800 block mt-0.5 truncate" title={topUtilizationDept?.name || 'ไม่มีข้อมูล'}>
                          {topUtilizationDept ? topUtilizationDept.name : 'ไม่มีข้อมูล'}
                        </span>
                        <span className="text-[10px] text-amber-600 font-bold block mt-0.5">
                          เบิกจ่ายไปแล้ว {topUtilizationDept ? topUtilizationDept.utilizationRate : 0}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mode Content: CHART */}
                  {budgetViewMode === 'chart' ? (
                    <div className="mt-6">
                      <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={departmentsData}
                            margin={{ top: 10, right: 10, left: -10, bottom: 5 }}
                            barGap={4}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis 
                              dataKey="name" 
                              axisLine={false} 
                              tickLine={false} 
                              tick={{ fontSize: 9, fill: '#64748b', fontWeight: 'bold' }} 
                              tickFormatter={(name) => {
                                if (name.length > 12) return name.substring(0, 12) + '...';
                                return name;
                              }}
                            />
                            <YAxis 
                              axisLine={false} 
                              tickLine={false} 
                              tick={{ fontSize: 10, fill: '#64748b' }}
                              tickFormatter={(value) => `฿${(value / 1000).toLocaleString()}k`}
                            />
                            <RechartsTooltip 
                              contentStyle={{ borderRadius: '12px', border: '1px solid #eeedf7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                              formatter={(value: number) => [`฿${value.toLocaleString()}`, '']}
                              labelStyle={{ fontWeight: 'bold', color: '#0f172a', fontSize: '11px', marginBottom: '4px' }}
                            />
                            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                            <Bar dataKey="budget" name="งบประมาณจัดสรร (Allocated)" fill="#00668a" radius={[4, 4, 0, 0]} maxBarSize={30} />
                            <Bar dataKey="spent" name="เบิกจ่ายจริง (Spent)" fill="#fea619" radius={[4, 4, 0, 0]} maxBarSize={30} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  ) : (
                    /* Mode Content: INFOGRAPHIC BREAKDOWN LIST */
                    <div className="mt-6 space-y-3 max-h-[280px] overflow-y-auto pr-1">
                      {departmentsData.map((dept, idx) => {
                        const colors = [
                          { bg: 'bg-sky-50', text: 'text-[#00668a]', bar: 'bg-[#00668a]' },
                          { bg: 'bg-emerald-50', text: 'text-[#006c49]', bar: 'bg-[#006c49]' },
                          { bg: 'bg-amber-50', text: 'text-amber-600', bar: 'bg-[#fea619]' },
                          { bg: 'bg-blue-50', text: 'text-blue-600', bar: 'bg-blue-500' },
                          { bg: 'bg-indigo-50', text: 'text-indigo-600', bar: 'bg-indigo-500' },
                          { bg: 'bg-purple-50', text: 'text-purple-600', bar: 'bg-purple-500' },
                          { bg: 'bg-rose-50', text: 'text-rose-600', bar: 'bg-rose-500' },
                        ];
                        const colorSet = colors[idx % colors.length];
                        
                        return (
                          <div key={dept.name} className="p-3 rounded-2xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className={`h-8 w-8 rounded-xl font-bold text-xs flex items-center justify-center ${colorSet.bg} ${colorSet.text} shrink-0`}>
                                {idx + 1}
                              </div>
                              <div className="min-w-0">
                                <h5 className="text-xs font-bold text-slate-800 leading-snug truncate" title={dept.name}>{dept.name}</h5>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-[10px] text-slate-400 font-medium">
                                    {dept.count} โครงการ
                                  </span>
                                  <span className="text-slate-300">•</span>
                                  <span className={`text-[10px] font-bold ${dept.utilizationRate >= 85 ? 'text-emerald-600' : dept.utilizationRate >= 50 ? 'text-amber-600' : 'text-slate-500'}`}>
                                    เบิกจ่าย {dept.utilizationRate}%
                                  </span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="sm:text-right min-w-[150px] shrink-0">
                              <div className="flex justify-between sm:justify-end gap-2 text-[10px] font-semibold mb-1">
                                <span className="text-slate-400 font-normal">เบิกจ่าย / จัดสรร:</span>
                                <span className="text-slate-700 font-mono">฿{dept.spent.toLocaleString()} / ฿{dept.budget.toLocaleString()}</span>
                              </div>
                              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                <div className={`h-full ${colorSet.bar} rounded-full`} style={{ width: `${Math.min(dept.utilizationRate, 100)}%` }}></div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-[10px] text-slate-400">
                  <div className="flex items-center gap-1">
                    <Info size={11} className="text-slate-300" />
                    <span>กดปุ่มสลับมุมมองเพื่อดูข้อมูลเปรียบเทียบในรูปอินโฟกราฟฟิคได้</span>
                  </div>
                  <div className="italic font-semibold">
                    อัปเดตอัตโนมัติ 2569
                  </div>
                </div>
              </div>

            </div>

            {/* Chart 3: Quarterly Expenditure Trend (Line Chart) */}
            <div className="mt-8 bg-white rounded-2xl border border-[#eeedf7] p-6 soft-shadow">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-6">
                <TrendingUp size={14} className="text-[#0284c7]" />
                <span>แนวโน้มการจัดสรรและเบิกจ่ายงบประมาณรายไตรมาส 2569 (Quarterly Budget Trends)</span>
              </h4>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={[
                      { name: 'ไตรมาส 1', 'งบจัดสรร': 2500000, 'เบิกจ่ายจริง': 2100000 },
                      { name: 'ไตรมาส 2', 'งบจัดสรร': 3200000, 'เบิกจ่ายจริง': 2800000 },
                      { name: 'ไตรมาส 3', 'งบจัดสรร': 4100000, 'เบิกจ่ายจริง': 3900000 },
                      { name: 'ไตรมาส 4', 'งบจัดสรร': 3500000, 'เบิกจ่ายจริง': 1500000 },
                    ]}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#eeedf7" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 12, fill: '#64748b' }}
                      tickFormatter={(value) => `฿${(value / 1000000).toFixed(1)}M`}
                    />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: '1px solid #eeedf7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      formatter={(value: number) => [`฿${value.toLocaleString()}`, '']}
                      labelStyle={{ fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                    <Line type="monotone" dataKey="งบจัดสรร" stroke="#00668a" strokeWidth={3} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="เบิกจ่ายจริง" stroke="#fea619" strokeWidth={3} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Fiscal Cutoff & Budget Control Dashboard */}
            <div className="mt-12 pt-10 border-t border-slate-200">
              <div className="mb-6">
                <span className="text-[10px] font-bold text-rose-600 bg-rose-50 border border-rose-100 px-2 py-1 rounded-md uppercase tracking-wider">
                  ระบบบริหารงบประมาณระดับสูง 2569 (Advanced Fiscal Management)
                </span>
                <h3 className="text-xl font-display font-bold text-slate-900 mt-2">
                  ระบบวิเคราะห์และควบคุมการตัดยอดโครงการรายไตรมาส 2569 (Fiscal Cutoff & Budget Deduction)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  กลไกการหักงบประมาณคงค้างสะสม ระงับยอดสัญญาเรียกเงินส่งคืนคลัง และปรับสมดุลการจัดสรรงบประมาณแผ่นดินส่วนกลางแบบเรียลไทม์
                </p>
              </div>

              {/* KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* 1. Original Budget */}
                <div className="bg-white rounded-xl border border-slate-200/80 p-5 soft-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-500">งบประมาณจัดตั้งตั้งต้น</span>
                    <div className="p-1 rounded-lg bg-sky-50 text-sky-600">
                      <Briefcase size={14} />
                    </div>
                  </div>
                  <div className="text-lg font-mono font-bold text-slate-900">
                    ฿{(projects.reduce((acc, p) => acc + p.budget, 0) + projects.reduce((acc, p) => acc + (p.deducted || 0), 0)).toLocaleString()}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">ยอดจัดสรรกรอบรวมก่อนการหักลดไตรมาส</p>
                </div>

                {/* 2. Total Deducted */}
                <div className="bg-white rounded-xl border border-rose-100 p-5 soft-shadow bg-gradient-to-br from-white to-rose-50/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-rose-700">ยอดเงินที่ถูกตัดยอด/หักจ่ายสะสม</span>
                    <div className="p-1 rounded-lg bg-rose-50 text-rose-600">
                      <AlertCircle size={14} />
                    </div>
                  </div>
                  <div className="text-lg font-mono font-bold text-rose-600">
                    ฿{projects.reduce((acc, p) => acc + (p.deducted || 0), 0).toLocaleString()}
                  </div>
                  <p className="text-[10px] text-rose-500 font-medium mt-1">จำนวนงบประมาณคงเหลือเรียกคืนคลังกลาง</p>
                </div>

                {/* 3. Spent */}
                <div className="bg-white rounded-xl border border-slate-200/80 p-5 soft-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-500">ยอดเบิกจ่ายสะสมสุทธิ</span>
                    <div className="p-1 rounded-lg bg-emerald-50 text-emerald-600">
                      <Check size={14} />
                    </div>
                  </div>
                  <div className="text-lg font-mono font-bold text-slate-900">
                    ฿{projects.reduce((acc, p) => acc + p.spent, 0).toLocaleString()}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    เบิกจ่าย {projects.reduce((acc, p) => acc + p.budget, 0) > 0 ? Math.round((projects.reduce((acc, p) => acc + p.spent, 0) / projects.reduce((acc, p) => acc + p.budget, 0)) * 100) : 0}% ของกรอบงบสุทธิ
                  </p>
                </div>

                {/* 4. Net Remaining */}
                <div className="bg-white rounded-xl border border-slate-200/80 p-5 soft-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-slate-500">คงเหลือพร้อมดำเนินงานสุทธิ</span>
                    <div className="p-1 rounded-lg bg-amber-50 text-amber-600">
                      <Info size={14} />
                    </div>
                  </div>
                  <div className="text-lg font-mono font-bold text-slate-800">
                    ฿{projects.reduce((acc, p) => acc + (p.budget - p.spent), 0).toLocaleString()}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">กรอบส่วนต่างสำรองปลอดภัยในระบบ</p>
                </div>
              </div>

              {/* Form & SVG Chart Column Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
                
                {/* Form Action Column (2 Cols) */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 soft-shadow lg:col-span-2">
                  <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
                    <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
                      <Settings size={15} />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">
                      ฟอร์มลงบันทึกอนุมัติตัดยอดงบประมาณแผ่นดิน
                    </h4>
                  </div>

                  <form onSubmit={handleExecuteCutoff} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        1. เลือกโครงการเป้าหมายในระบบ <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={selectedCutoffProjectId}
                        onChange={(e) => {
                          setSelectedCutoffProjectId(e.target.value);
                          const proj = projects.find(p => p.id === e.target.value);
                          if (proj) {
                            setCutoffAmount('');
                          }
                        }}
                        className="w-full p-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:border-rose-500 outline-none transition"
                        required
                      >
                        <option value="">-- กรุณาเลือกโครงการเป้าหมาย --</option>
                        {projects.map(p => (
                          <option key={p.id} value={p.id}>
                            [{p.code}] {p.nameThai.substring(0, 40)}... (คงเหลือ ฿{(p.budget - p.spent).toLocaleString()})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          2. ประเภทธุรกรรมการเงิน <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={cutoffType}
                          onChange={(e) => setCutoffType(e.target.value as any)}
                          className="w-full p-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:border-rose-500 outline-none transition"
                        >
                          <option value="deduct">หักลดยอดงบประมาณ (Deduct)</option>
                          <option value="freeze">ระงับงบคงเหลือทั้งหมด (Freeze)</option>
                          <option value="reallocate">โอนงบเพื่อส่งคืนกระทรวง (Reallocate)</option>
                          <option value="add">จัดสรรงบประมาณสนับสนุนเพิ่ม (Add)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          3. จำนวนเงินขอตัดจ่าย (บาท) <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="เช่น 150000"
                          value={cutoffAmount}
                          onChange={(e) => setCutoffAmount(e.target.value)}
                          min="1"
                          className="w-full p-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:border-rose-500 outline-none font-mono transition"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        4. ผู้มีอำนาจลงบันทึกรับรองอนุมัติ
                      </label>
                      <input
                        type="text"
                        value={cutoffExecutor}
                        onChange={(e) => setCutoffExecutor(e.target.value)}
                        placeholder="ชื่อ-นามสกุลผู้อนุมัติ"
                        className="w-full p-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:border-rose-500 outline-none transition"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        5. เหตุผลความจำเป็นและข้อมูลประกอบอ้างอิง
                      </label>
                      <textarea
                        rows={2}
                        value={cutoffReason}
                        onChange={(e) => setCutoffReason(e.target.value)}
                        placeholder="ระบุวัตถุประสงค์ เช่น หักงบส่งคืนหลังผู้จัดซื้อจัดจ้างได้งบต่ำกว่ากรอบราคากลางปี"
                        className="w-full p-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:border-rose-500 outline-none transition"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-slate-900 hover:bg-rose-700 text-white font-semibold text-xs transition flex items-center justify-center gap-1.5 shadow"
                    >
                      <Check size={14} />
                      <span>อนุมัติและประมวลผลตัดยอดตัดบัญชีสะเด็ดน้ำ</span>
                    </button>
                  </form>
                </div>

                {/* Comparative Charts Visualizer Column (3 Cols) */}
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 soft-shadow lg:col-span-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-100">
                      <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
                        <BarChart3 size={15} />
                      </div>
                      <h4 className="text-xs font-bold text-slate-900">
                        กราฟวิเคราะห์งบประมาณจัดสรรเปรียบเทียบกับงบประมาณหักห้ามและใช้ไปรายโครงการ
                      </h4>
                    </div>

                    <p className="text-[10px] text-slate-500 mb-4 leading-relaxed">
                      แสดงอัตราการเรียกเก็บงบประมาณคงเหลือและตัดสัดส่วนแบบกราฟแท่งเปรียบเทียบ 3 มิติ (งบจัดสรรสุทธิ / งบเบิกจ่ายไปแล้ว / ยอดเงินถูกหักตัดยอด) สำหรับ 5 โครงการแรกที่มีกรอบงบประมาณสูงสุด
                    </p>

                    {/* SVG Graph Drawing */}
                    <div className="w-full py-2">
                      <div className="relative h-48 w-full">
                        <svg className="w-full h-full" viewBox="0 0 400 160" preserveAspectRatio="none">
                          {/* Grid Y Line Markers */}
                          <line x1="30" y1="20" x2="390" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="30" y1="60" x2="390" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="30" y1="100" x2="390" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                          <line x1="30" y1="140" x2="390" y2="140" stroke="#e2e8f0" strokeWidth="1.5" />

                          {projects.slice(0, 5).map((p, idx) => {
                            const xBase = 45 + idx * 70;
                            // Scale dynamic values based on max budget in system
                            const maxVal = Math.max(...projects.map(pr => pr.budget + (pr.deducted || 0)));
                            const scale = 110 / (maxVal || 1);

                            const budgetHeight = p.budget * scale;
                            const spentHeight = p.spent * scale;
                            const deductedHeight = (p.deducted || 0) * scale;

                            return (
                              <g key={p.id}>
                                {/* Original Budget Bar */}
                                <rect
                                  x={xBase}
                                  y={140 - budgetHeight}
                                  width="12"
                                  height={Math.max(2, budgetHeight)}
                                  fill="#0284c7"
                                  rx="2"
                                  className="transition-all duration-300 hover:opacity-80"
                                >
                                  <title>{p.code} | งบสุทธิ: ฿{p.budget.toLocaleString()}</title>
                                </rect>

                                {/* Spent Bar */}
                                <rect
                                  x={xBase + 14}
                                  y={140 - spentHeight}
                                  width="12"
                                  height={Math.max(2, spentHeight)}
                                  fill="#059669"
                                  rx="2"
                                  className="transition-all duration-300 hover:opacity-80"
                                >
                                  <title>{p.code} | เบิกจ่าย: ฿{p.spent.toLocaleString()}</title>
                                </rect>

                                {/* Deducted Bar */}
                                <rect
                                  x={xBase + 28}
                                  y={140 - deductedHeight}
                                  width="12"
                                  height={Math.max(2, deductedHeight)}
                                  fill="#e11d48"
                                  rx="2"
                                  className="transition-all duration-300 hover:opacity-80"
                                >
                                  <title>{p.code} | หักลดยอด: ฿{(p.deducted || 0).toLocaleString()}</title>
                                </rect>

                                {/* Label Code */}
                                <text
                                  x={xBase + 20}
                                  y="152"
                                  textAnchor="middle"
                                  fill="#64748b"
                                  fontSize="8"
                                  fontWeight="bold"
                                  fontFamily="monospace"
                                >
                                  {p.code}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>

                      {/* Legends */}
                      <div className="flex flex-wrap justify-center items-center gap-5 mt-4 text-[10px] font-bold text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <span className="h-3 w-3 rounded bg-[#0284c7]"></span>
                          <span>งบสุทธิคงเหลือ (Net Budget)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="h-3 w-3 rounded bg-[#059669]"></span>
                          <span>เบิกจ่ายแล้ว (Spent)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="h-3 w-3 rounded bg-[#e11d48]"></span>
                          <span>ถูกหัก/ตัดยอดสะสม (Deducted)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-3 text-[9px] text-slate-400 italic text-right mt-4">
                    วิเคราะห์ข้อมูลจากงบการเบิกจ่ายจริงตามรายงานระบบติดตามประเมินผลกลาง e-Budgeting
                  </div>
                </div>
              </div>

              {/* Transactions Ledger Audit Log */}
              <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden soft-shadow">
                <div className="p-5 border-b border-slate-100 bg-[#fcfbfe] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <span>สมุดบัญชีคุมและตรวจสารสนเทศธุรกรรมตัดยอดโครงการ (Fiscal Ledger & Reallocation Journal)</span>
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-1">
                      ประวัติบันทึกการตัดงบ หักเปอร์เซ็นต์ส่วนเกิน และโอนย้ายเงินระงับโครงการทั้งหมดเพื่อความโปร่งใสตรวจสอบได้
                    </p>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {/* Search Field */}
                    <div className="relative flex-grow sm:flex-grow-0">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
                        <Search size={11} />
                      </span>
                      <input
                        type="text"
                        placeholder="ค้นหาชื่อโครงการ รหัสธุรกรรม หรือผู้อนุมัติ..."
                        value={searchTxQuery}
                        onChange={(e) => setSearchTxQuery(e.target.value)}
                        className="w-full sm:w-56 pl-8 pr-4 py-1.5 text-[11px] bg-white border border-slate-200 rounded-lg focus:border-rose-500 outline-none transition"
                      />
                    </div>

                    {/* Print Button */}
                    <button
                      onClick={() => {
                        const printWindow = window.open('', '_blank');
                        if (!printWindow) {
                          showToast('ไม่สามารถเปิดหน้าต่างพิมพ์ได้ กรุณาอนุญาตโฆษณาป๊อปอัพ', 'error');
                          return;
                        }
                        
                        const txRows = transactions.map(tx => `
                          <tr style="border-bottom: 1px solid #ddd;">
                            <td style="padding: 8px; font-family: monospace;">${tx.id}</td>
                            <td style="padding: 8px;"><b>${tx.projectCode}</b></td>
                            <td style="padding: 8px;">${tx.projectName}</td>
                            <td style="padding: 8px; font-weight: bold;">
                              ${tx.type === 'deduct' ? '<span style="color:#e11d48">หักลดยอด</span>' : 
                                tx.type === 'freeze' ? '<span style="color:#d97706">ระงับยอดคงเหลือ</span>' : 
                                tx.type === 'reallocate' ? '<span style="color:#2563eb">โอนงบไปส่วนกลาง</span>' : 
                                '<span style="color:#16a34a">เพิ่มงบประมาณ</span>'}
                            </td>
                            <td style="padding: 8px; font-weight: bold; text-align: right;">฿${tx.amount.toLocaleString()}</td>
                            <td style="padding: 8px; font-size: 11px;">${tx.reason}</td>
                            <td style="padding: 8px;">${tx.executor}</td>
                            <td style="padding: 8px; font-family: monospace;">${tx.date}</td>
                          </tr>
                        `).join('');

                        const totalDeductedStr = projects.reduce((acc, pr) => acc + (pr.deducted || 0), 0).toLocaleString();

                        printWindow.document.write(`
                          <html>
                            <head>
                              <title>รายงานการตรวจสอบและตัดยอดงบประมาณประจำปี</title>
                              <style>
                                body { font-family: 'Sarabun', 'Helvetica Neue', Arial, sans-serif; padding: 40px; color: #333; }
                                table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
                                th { background: #f4f6f8; text-align: left; padding: 10px; border-bottom: 2px solid #ddd; }
                                .header { text-align: center; margin-bottom: 30px; }
                                .summary { display: flex; justify-content: space-between; margin: 30px 0; background: #fafafa; padding: 15px; border-radius: 8px; border: 1px solid #eee; }
                                .footer { margin-top: 50px; text-align: right; font-size: 12px; }
                              </style>
                            </head>
                            <body>
                              <div class="header">
                                <h2 style="margin: 0; color: #00668a;">${siteTitleTh}</h2>
                                <p style="margin: 5px 0 0 0; font-size: 14px; color: #666;">รายงานสรุปบัญชีการตัดยอดและหักงบประมาณแผ่นดินรายโครงการ</p>
                                <p style="margin: 5px 0 0 0; font-size: 12px; color: #999;">พิมพ์รายงานเมื่อ: ${new Date().toLocaleDateString('th-TH')} เวลา ${new Date().toLocaleTimeString('th-TH')}</p>
                              </div>
                              
                              <div class="summary">
                                <div><b>จำนวนรายการทั้งหมด:</b> ${transactions.length} รายการ</div>
                                <div><b>ยอดรวมหักจ่ายสะสมสะเด็ดน้ำ:</b> <span style="color:#e11d48; font-weight:bold;">฿${totalDeductedStr}</span></div>
                              </div>

                              <table>
                                <thead>
                                  <tr>
                                    <th>รหัสอ้างอิง</th>
                                    <th>รหัสโครงการ</th>
                                    <th>ชื่อโครงการ</th>
                                    <th>ประเภทธุรกรรม</th>
                                    <th style="text-align: right;">จำนวนเงิน</th>
                                    <th>เหตุผลประกอบธุรกรรม</th>
                                    <th>ผู้อนุมัติบันทึก</th>
                                    <th>วันที่ลงข้อมูล</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  ${txRows}
                                </tbody>
                              </table>

                              <div class="footer">
                                <p>ลงชื่อ.............................................................. ผู้รับรองรายงาน</p>
                                <p style="margin-right: 50px; color:#666;">( นางสาวภัทรนันท์ แสนลิ้ม )<br>ผู้อำนวยการกลุ่มนโยบายและแผน</p>
                              </div>
                              
                              <script>
                                window.onload = function() { window.print(); };
                              </script>
                            </body>
                          </html>
                        `);
                        printWindow.document.close();
                        showToast('เรียกโปรแกรมพิมพ์สำเร็จ', 'success');
                      }}
                      className="p-1.5 text-xs font-semibold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-lg flex items-center gap-1 shadow-sm transition shrink-0"
                    >
                      <Printer size={13} />
                      <span className="hidden sm:inline">พิมพ์รายงาน</span>
                    </button>

                    {/* CSV Export Button */}
                    <button
                      onClick={() => {
                        const headers = ['รหัสรายการ,รหัสโครงการ,ชื่อโครงการ,ประเภท,จำนวนเงินหักจ่าย (บาท),เหตุผลการขอตัดยอด,ผู้ทำรายการ,วันที่ทำรายการ'];
                        const rows = transactions.map(tx => {
                          const typeLabel = tx.type === 'deduct' ? 'หักลดยอด' : tx.type === 'freeze' ? 'ระงับยอดคงเหลือ' : tx.type === 'reallocate' ? 'โอนย้ายงบ' : 'เพิ่มงบประมาณ';
                          return `"${tx.id}","${tx.projectCode}","${tx.projectName.replace(/"/g, '""')}","${typeLabel}",${tx.amount},"${tx.reason.replace(/"/g, '""')}","${tx.executor.replace(/"/g, '""')}","${tx.date}"`;
                        });
                        const csvContent = "\uFEFF" + headers.concat(rows).join("\n"); // Prepend UTF-8 BOM
                        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement("a");
                        link.setAttribute("href", url);
                        link.setAttribute("download", `รายงานควบคุมงบตัดยอด_${new Date().toISOString().split('T')[0]}.csv`);
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                        showToast('ส่งออกสเปรดชีตบัญชีคุมยอดเป็น CSV เรียบร้อยแล้ว', 'success');
                      }}
                      className="p-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg flex items-center gap-1 shadow-sm transition shrink-0"
                    >
                      <FileSpreadsheet size={13} />
                      <span className="hidden sm:inline">ส่งออกสเปรดชีต</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        <th className="p-3 pl-6">รหัสอ้างอิง</th>
                        <th className="p-3">รหัสโครงการ</th>
                        <th className="p-3">ชื่อโครงการ</th>
                        <th className="p-3">ประเภท</th>
                        <th className="p-3 text-right">จำนวนเงินตัดยอด</th>
                        <th className="p-3">เหตุผลความจำเป็น</th>
                        <th className="p-3">ผู้อนุมัติทำรายการ</th>
                        <th className="p-3">วันที่ลงบัญชี</th>
                        <th className="p-3 pr-6 text-center">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px]">
                      {transactions.filter(t => {
                        const q = searchTxQuery.toLowerCase();
                        return t.id.toLowerCase().includes(q) ||
                          t.projectCode.toLowerCase().includes(q) ||
                          t.projectName.toLowerCase().includes(q) ||
                          t.executor.toLowerCase().includes(q) ||
                          t.reason.toLowerCase().includes(q);
                      }).length > 0 ? (
                        transactions.filter(t => {
                          const q = searchTxQuery.toLowerCase();
                          return t.id.toLowerCase().includes(q) ||
                            t.projectCode.toLowerCase().includes(q) ||
                            t.projectName.toLowerCase().includes(q) ||
                            t.executor.toLowerCase().includes(q) ||
                            t.reason.toLowerCase().includes(q);
                        }).map(tx => (
                          <tr key={tx.id} className="hover:bg-slate-50/50 transition">
                            <td className="p-3 pl-6 font-mono text-[10px] text-slate-400">
                              {tx.id}
                            </td>
                            <td className="p-3 font-mono text-[10px] font-bold text-[#00668a]">
                              {tx.projectCode}
                            </td>
                            <td className="p-3 max-w-[180px] truncate font-medium text-slate-800" title={tx.projectName}>
                              {tx.projectName}
                            </td>
                            <td className="p-3">
                              {tx.type === 'deduct' && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-50 text-rose-700 border border-rose-100">
                                  หักลดยอดงบ
                                </span>
                              )}
                              {tx.type === 'freeze' && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-100">
                                  ระงับยอดคงเหลือ
                                </span>
                              )}
                              {tx.type === 'reallocate' && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-100">
                                  โอนงบไปส่วนกลาง
                                </span>
                              )}
                              {tx.type === 'add' && (
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                                  จัดสรรเพิ่มเติม
                                </span>
                              )}
                            </td>
                            <td className="p-3 text-right font-mono font-bold text-slate-900">
                              ฿{tx.amount.toLocaleString()}
                            </td>
                            <td className="p-3 max-w-[200px] truncate text-[10px] text-slate-500" title={tx.reason}>
                              {tx.reason}
                            </td>
                            <td className="p-3 text-slate-600 font-semibold text-[10px]">
                              {tx.executor}
                            </td>
                            <td className="p-3 font-mono text-[10px] text-slate-400">
                              {tx.date}
                            </td>
                            <td className="p-3 pr-6 text-center">
                              <button
                                onClick={() => handleRevertTransaction(tx.id)}
                                className="text-rose-600 hover:text-rose-900 font-bold hover:underline text-[10px] transition-all"
                                title="ยกเลิกการตัดงบประเมินเพื่อคืนยอดคืนสู่โครงการเป้าหมาย"
                              >
                                คืนงบโครงการ
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={9} className="p-8 text-center text-slate-400 italic">
                            ไม่พบรายการธุรกรรมตัดยอดตามเงื่อนไขค้นหา
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>
        )}



        {/* --- TAB CONTENT: CONTACT US (ติดต่อ) --- */}
        {currentTab === 'contact' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              
              {/* Left Column: Contact Form */}
              <div className="bg-white rounded-2xl border border-[#eeedf7] p-8 soft-shadow">
                <div className="group/contactTitle">
                  <h2 className="text-xl font-display font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                    <span>{tabContactTitle}</span>
                    {isLoggedIn && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); openEditHeadersModal(); }}
                        className="opacity-0 group-hover/contactTitle:opacity-100 text-amber-500 hover:text-[#00668a] transition p-0.5 rounded hover:bg-amber-50"
                        title="แก้ไขหัวข้อการติดต่อ"
                      >
                        <Edit3 size={13} />
                      </button>
                    )}
                  </h2>
                </div>
                <p className="text-xs text-slate-500 mb-6">
                  คุณสามารถฝากข้อซักถาม ส่งรายงานความขัดข้อง หรือติดต่อรับคำปรึกษาด้านนโยบายและแผนงานโดยกรอกข้อมูลด้านล่าง
                </p>

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1 uppercase tracking-wide">ชื่อ-นามสกุลของคุณ *</label>
                      <input
                        type="text"
                        required
                        placeholder="ดร. สมหญิง สมบูรณ์"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-[#fbf8ff] border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1 uppercase tracking-wide">อีเมลติดต่อกลับ *</label>
                      <input
                        type="email"
                        required
                        placeholder="somying@school.ac.th"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-[#fbf8ff] border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1 uppercase tracking-wide">เบอร์โทรศัพท์</label>
                      <input
                        type="tel"
                        placeholder="081-234-5678"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-[#fbf8ff] border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1 uppercase tracking-wide">ชื่อโรงเรียน / สังกัด</label>
                      <input
                        type="text"
                        placeholder="โรงเรียนสกลราชวิทยานุกูล"
                        value={contactForm.school}
                        onChange={(e) => setContactForm({ ...contactForm, school: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-[#fbf8ff] border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1 uppercase tracking-wide">หัวข้อข้อความ *</label>
                    <input
                      type="text"
                      required
                      placeholder="ขอสอบถามงบสนับสนุนโครงการ AI ห้องเรียนอัจฉริยะ"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-[#fbf8ff] border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1 uppercase tracking-wide">รายละเอียดข้อความที่คุณต้องการติดต่อสอบถาม *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="กรุณาอธิบายข้อซักถามอย่างย่อเพื่อให้เจ้าหน้าที่ประสานกลุ่มงานที่รับผิดชอบได้ถูกต้อง..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-[#fbf8ff] border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#00668a] hover:bg-[#004c69] text-white py-2.5 rounded-lg text-xs font-bold shadow transition flex items-center justify-center gap-1.5"
                  >
                    <Send size={13} />
                    <span>ส่งข้อความ</span>
                  </button>
                </form>
              </div>

              {/* Right Column: Address Map & Contacts Details */}
              <div className="flex flex-col justify-between gap-6">
                
                {/* Contact info card */}
                <div className="bg-white rounded-2xl border border-[#eeedf7] p-8 soft-shadow flex-grow">
                  <h3 className="text-lg font-display font-bold text-slate-950 mb-4">ข้อมูลการติดต่อ</h3>
                  
                  <div className="space-y-4 text-xs text-slate-600">
                    <div className="flex items-start gap-3">
                      <MapPin className="text-[#00668a] shrink-0 mt-0.5" size={16} />
                      <div>
                        <strong className="text-slate-900">{siteTitleTh}</strong>
                        <p className="mt-1">ถนนไอทียู ตำบลธาตุเชิงชุม อำเภอเมือง จังหวัดสกลนคร 47000</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="text-[#00668a] shrink-0 mt-0.5" size={16} />
                      <div>
                        <strong className="text-slate-900">โทรศัพท์สำนักงาน</strong>
                        <p className="mt-1">042-728118</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="text-[#00668a] shrink-0 mt-0.5" size={16} />
                      <div>
                        <strong className="text-slate-900">อีเมลสารบรรณกลาง</strong>
                        <p className="mt-1">saraban@sesaosakon.go.th</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Map component */}
                <div className="bg-slate-100 rounded-2xl overflow-hidden h-64 relative border border-[#eeedf7] shadow-inner group">
                  <iframe 
                    src="https://maps.google.com/maps?q=สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาสกลนคร&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 z-0 opacity-90"
                  ></iframe>
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-center p-4">
                    <div className="bg-white/95 p-5 rounded-2xl shadow-lg border border-[#eeedf7] max-w-xs relative z-10 pointer-events-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <MapPin className="text-rose-600 mx-auto animate-bounce mb-2" size={28} />
                      <h4 className="text-xs font-bold text-slate-950">SESAO Sakon Nakhon</h4>
                      <p className="text-[10px] text-slate-500 mt-1">ถนนไอทียู ตำบลธาตุเชิงชุม อำเภอเมือง จังหวัดสกลนคร</p>
                      <a 
                        href="https://maps.app.goo.gl/BcQyDjgQLpz7Z9xC8" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block mt-3 bg-[#00668a] hover:bg-[#004c69] text-white px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase transition"
                      >
                        เปิดในแอป Google Maps
                      </a>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* --- TAB CONTENT: CUSTOM TAB PAGES --- */}
        {!['home', 'personnel', 'projects', 'planning', 'statistics', 'contact'].includes(currentTab) && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            {(() => {
              const matchedTab = menus.find(m => m.key === currentTab);
              if (matchedTab) {
                return (
                  <div className="bg-white rounded-2xl border border-[#eeedf7] p-8 md:p-12 soft-shadow">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                      <div className="h-12 w-12 rounded-xl bg-[#00668a]/10 text-[#00668a] flex items-center justify-center">
                        {getMenuIcon(matchedTab.iconName, 24)}
                      </div>
                      <div>
                        <h2 className="text-2xl font-display font-bold text-slate-900">{matchedTab.label}</h2>
                        <p className="text-xs text-slate-400 mt-0.5">ส่วนข้อมูลสารสนเทศและเนื้อหาเพิ่มเติม</p>
                      </div>
                    </div>
                    
                    <div className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-4 whitespace-pre-wrap">
                      {matchedTab.customContent || (
                        <div className="text-center py-12 text-slate-400">
                          <Globe size={48} className="mx-auto text-slate-300 mb-3" />
                          <p className="font-semibold">ไม่มีเนื้อหาแสดงผล</p>
                          <p className="text-xs mt-1">กรุณากดสัญลักษณ์ฟันเฟืองด้านบนเพื่อเพิ่มหรือแก้ไขคำอธิบายของแถบนี้</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }
              return (
                <div className="text-center py-20 bg-white rounded-2xl border border-[#eeedf7]">
                  <Globe size={48} className="mx-auto text-slate-300 mb-3 animate-bounce" />
                  <h3 className="text-lg font-bold text-slate-900">ไม่พบหน้าที่คุณเลือก</h3>
                  <p className="text-xs text-slate-500 mt-1">หน้าดังกล่าวยังไม่ได้กำหนดข้อมูล หรืออาจถูกลบไปแล้ว</p>
                  <button 
                    onClick={() => setCurrentTab('home')}
                    className="mt-6 bg-[#00668a] hover:bg-[#004c69] text-white px-4 py-2 rounded-xl text-xs font-semibold"
                  >
                    กลับสู่หน้าหลัก
                  </button>
                </div>
              );
            })()}
          </div>
        )}

      </main>

      {/* --- FOOTER AT BOTTOM --- */}
      <footer className="bg-slate-900 text-white mt-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1: Info and group title */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 bg-[#00668a] rounded-lg flex items-center justify-center text-white">
                  <Building2 size={16} />
                </div>
                <h4 className="font-display font-bold text-base text-white">{siteTitleEn}</h4>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {siteTitleTh}
              </p>
            </div>

            {/* Column 2: Contact Info */}
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4">Contact Details</h5>
              <ul className="text-xs text-slate-300 space-y-2.5">
                <li className="flex items-start gap-2">
                  <MapPin size={14} className="text-[#38bdf8] shrink-0 mt-0.5" />
                  <span>ถนนไอทียู ตำบลธาตุเชิงชุม อำเภอเมือง จังหวัดสกลนคร 47000</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={14} className="text-[#38bdf8] shrink-0" />
                  <span>042-728118</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={14} className="text-[#38bdf8] shrink-0" />
                  <span>saraban@sesaosakon.go.th</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Governance links */}
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4">Governance</h5>
              <ul className="text-xs text-slate-300 space-y-2">
                {['Privacy Policy', 'Digital Governance', 'Internal Audit', 'Site Map'].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#38bdf8] hover:underline transition">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Quick Links */}
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4">Quick Links</h5>
              <ul className="text-xs text-slate-300 space-y-2">
                {[
                  { name: 'Ministry of Education', url: 'https://www.moe.go.th' },
                  { name: 'OBEC Portal', url: 'https://www.obec.go.th' },
                  { name: 'E-Budgeting System', url: '#' },
                  { name: 'Staff Directory', url: '#' }
                ].map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      onClick={(e) => link.url === '#' && e.preventDefault()}
                      className="hover:text-[#38bdf8] hover:underline transition"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <div className="mt-12 pt-6 border-t border-slate-800 text-center text-[10px] text-slate-500">
            <p>© 2024 Policy and Planning Group, Sakon Nakhon Secondary Educational Service Area Office. All Rights Reserved.</p>
          </div>
        </div>
      </footer>


      {/* --- INTERACTIVE MENU CONFIGURATOR MODAL --- */}
      {showMenuConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl w-full max-w-2xl my-8 overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#00668a] to-[#38bdf8] p-5 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <Settings size={18} className="animate-spin-slow" />
                <div>
                  <h3 className="font-display font-bold text-sm">ปรับแต่งแถบเมนูนำทาง (Navigation Customizer)</h3>
                  <p className="text-[10px] text-white/80">คุณสามารถจัดเรียงลำดับ เปลี่ยนชื่อ เปลี่ยนไอคอน ซ่อน/แสดง หรือเพิ่มแถบเมนูใหม่ได้ตามใจชอบ</p>
                </div>
              </div>
              <button 
                onClick={() => { setShowMenuConfigModal(false); setEditingMenuKey(null); }}
                className="hover:bg-white/10 p-1.5 rounded-lg text-white transition"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content Area (Scrollable) */}
            <div className="p-6 space-y-8 overflow-y-auto flex-grow text-slate-800">
              
              {/* Reset/Quick Info Banner */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-[#00668a]/5 p-4 rounded-xl border border-[#00668a]/10">
                <div className="flex gap-2.5 items-start">
                  <Info size={16} className="text-[#00668a] shrink-0 mt-0.5" />
                  <div className="text-[11px] text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">คำแนะนำ:</strong> การเปลี่ยนแปลงใดๆ จะบันทึกไว้ในเบราว์เซอร์ของคุณโดยอัตโนมัติ 
                    คุณสามารถรีเซ็ตโครงสร้างและลำดับของแถบเมนูให้กลับเป็นของสำนักงานได้ตลอดเวลา
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleResetMenus}
                  className="px-3 py-1.5 shrink-0 bg-white hover:bg-slate-50 border border-slate-200 text-[#00668a] text-[10px] font-bold rounded-lg transition shadow-sm"
                >
                  คืนค่าเริ่มต้นสำนักงาน
                </button>
              </div>

              {/* SECTION 1: EDIT AND REORDER EXISTING MENUS */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00668a]"></span>
                  <span>ลำดับแถบและชื่อเมนูปัจจุบัน</span>
                </h4>
                
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1 border border-slate-100 rounded-xl p-2 bg-slate-50">
                  {menus.map((item, index) => {
                    const isEditing = editingMenuKey === item.key;
                    
                    return (
                      <div 
                        key={item.key}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl border transition-all ${
                          item.visible 
                            ? 'bg-white border-[#eeedf7]' 
                            : 'bg-white/60 border-slate-200 opacity-60'
                        }`}
                      >
                        {/* Left Side: Drag-Free Reorder Buttons & Icon + Name */}
                        <div className="flex items-center gap-2.5 flex-grow">
                          {/* Reorder Buttons */}
                          <div className="flex flex-col gap-0.5">
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => handleMoveMenuUp(index)}
                              className="p-1 rounded text-slate-400 hover:text-[#00668a] hover:bg-slate-100 disabled:opacity-20 disabled:hover:bg-transparent transition"
                              title="ย้ายขึ้น"
                            >
                              <ChevronDown size={12} className="rotate-180" />
                            </button>
                            <button
                              type="button"
                              disabled={index === menus.length - 1}
                              onClick={() => handleMoveMenuDown(index)}
                              className="p-1 rounded text-slate-400 hover:text-[#00668a] hover:bg-slate-100 disabled:opacity-20 disabled:hover:bg-transparent transition"
                              title="ย้ายลง"
                            >
                              <ChevronDown size={12} />
                            </button>
                          </div>

                          {/* Menu Icon & Name Display or Input Editor */}
                          {isEditing ? (
                            <div className="flex flex-col gap-2 flex-grow pr-3">
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={editingMenuLabel}
                                  onChange={(e) => setEditingMenuLabel(e.target.value)}
                                  className="px-2 py-1 text-xs border border-[#bdc8d1] rounded-lg outline-none focus:border-[#00668a] bg-[#fbf8ff] flex-grow"
                                  placeholder="ชื่อเมนูภาษาไทย"
                                />
                                <select
                                  value={editingMenuIcon}
                                  onChange={(e) => setEditingMenuIcon(e.target.value)}
                                  className="px-2 py-1 text-xs border border-[#bdc8d1] rounded-lg bg-white outline-none focus:border-[#00668a] text-slate-700 font-semibold"
                                >
                                  {['Home', 'User', 'Briefcase', 'FileText', 'BarChart3', 'Mail', 'Globe', 'BookOpen', 'Award', 'TrendingUp', 'Clock'].map(iconOpt => (
                                    <option key={iconOpt} value={iconOpt}>{iconOpt}</option>
                                  ))}
                                </select>
                              </div>
                              <div className="flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleSaveMenuEdit(item.key)}
                                  className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-bold transition flex items-center gap-1"
                                >
                                  <Check size={10} /> บันทึก
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingMenuKey(null)}
                                  className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded text-[10px] font-semibold transition"
                                >
                                  ยกเลิก
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 bg-slate-100 rounded-lg text-slate-500">
                                {getMenuIcon(item.iconName, 13)}
                              </span>
                              <div className="flex flex-col">
                                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                                  <span>{item.label}</span>
                                  {item.isCustom && (
                                    <span className="text-[8px] bg-[#00668a]/10 text-[#00668a] px-1.5 py-0.5 rounded-full font-bold">กำหนดเอง</span>
                                  )}
                                </span>
                                <span className="text-[9px] font-mono text-slate-400">คีย์: {item.key}</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Right Side: Quick Action Toggles */}
                        {!isEditing && (
                          <div className="flex items-center gap-1.5 mt-2 sm:mt-0 ml-7 sm:ml-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                            {/* Visibility toggle button */}
                            <button
                              type="button"
                              onClick={() => handleToggleMenuVisibility(item.key)}
                              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition border flex items-center gap-1 ${
                                item.visible
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                  : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'
                              }`}
                              title={item.visible ? 'ซ่อนแถบเมนูนี้' : 'แสดงแถบเมนูนี้'}
                            >
                              <Eye size={11} />
                              <span>{item.visible ? 'แสดงอยู่' : 'ซ่อนอยู่'}</span>
                            </button>

                            {/* Edit Label/Icon */}
                            <button
                              type="button"
                              onClick={() => handleStartEditMenu(item)}
                              className="px-2 py-1 text-[10px] font-bold rounded-lg transition bg-slate-100 text-[#00668a] border border-slate-200 hover:bg-slate-200"
                            >
                              แก้ไขชื่อ/ไอคอน
                            </button>

                            {/* Delete custom menus */}
                            {item.isCustom && (
                              <button
                                type="button"
                                onClick={() => handleDeleteMenu(item.key)}
                                className="p-1.5 text-rose-500 hover:bg-rose-50 hover:text-rose-700 rounded-lg transition"
                                title="ลบถาวร"
                              >
                                <X size={14} />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 2: CREATE NEW MENU TAB */}
              <div className="border-t border-slate-100 pt-6">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
                  <span>สร้างแถบเมนูใหม่ (เพิ่มเนื้อหาแบบกำหนดเอง)</span>
                </h4>

                <form onSubmit={handleCreateMenu} className="bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">ชื่อแถบเมนูที่แสดงผล *</label>
                      <input
                        type="text"
                        required
                        placeholder="เช่น แหล่งเรียนรู้ออนไลน์, งานวิจัยนโยบาย"
                        value={newMenuLabel}
                        onChange={(e) => setNewMenuLabel(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">สัญลักษณ์ (ไอคอนสำหรับเมนู) *</label>
                      <select
                        value={newMenuIcon}
                        onChange={(e) => setNewMenuIcon(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-white border border-[#bdc8d1] rounded-lg outline-none focus:border-[#00668a] text-slate-700 font-semibold"
                      >
                        {[
                          { val: 'Globe', lbl: 'Globe (ลูกโลก)' },
                          { val: 'BookOpen', lbl: 'BookOpen (หนังสือเรียน)' },
                          { val: 'Award', lbl: 'Award (รางวัล/ผลงาน)' },
                          { val: 'TrendingUp', lbl: 'TrendingUp (แนวโน้ม/เป้าหมาย)' },
                          { val: 'Clock', lbl: 'Clock (เวลา/กำหนดการ)' },
                          { val: 'FileText', lbl: 'FileText (เอกสาร)' },
                          { val: 'User', lbl: 'User (บุคลากร)' },
                          { val: 'Briefcase', lbl: 'Briefcase (โครงการ)' },
                          { val: 'Mail', lbl: 'Mail (กล่องข้อความ)' }
                        ].map(opt => (
                          <option key={opt.val} value={opt.val}>{opt.lbl}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">เนื้อหาของแถบเมนูนี้ (ข้อมูลที่จะแสดงในหน้านี้) *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="กรอกรายละเอียด หรือคำชี้แจงต่างๆ สำหรับหน้านี้ ตัวอย่างเช่น: ยินดีต้อนรับสู่ศูนย์บริการข้อมูล..."
                      value={newMenuContent}
                      onChange={(e) => setNewMenuContent(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-white border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition resize-none font-sans leading-relaxed"
                    ></textarea>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="bg-[#00668a] hover:bg-[#004c69] text-white px-5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus size={13} />
                      <span>บันทึกและเปิดหน้าเมนูใหม่</span>
                    </button>
                  </div>
                </form>
              </div>

            </div>

            {/* Footer buttons */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-end shrink-0">
              <button 
                type="button"
                onClick={() => { setShowMenuConfigModal(false); setEditingMenuKey(null); }}
                className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition"
              >
                ปิดหน้าตั้งค่าเมนู
              </button>
            </div>
          </motion.div>
        </div>
      )}


      {/* --- MODAL FOR EDITING WEB HEADERS --- */}
      {showEditHeadersModal && isLoggedIn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-gradient-to-r from-[#00668a] to-[#38bdf8] p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Edit3 size={18} />
                <h3 className="font-display font-bold text-sm">ตั้งค่าหัวข้อข้อความต่างๆ บนเว็บไซต์ (ผู้ดูแลระบบ)</h3>
              </div>
              <button 
                onClick={() => setShowEditHeadersModal(false)}
                className="hover:bg-white/10 p-1.5 rounded-lg text-white transition"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveHeaders} className="p-6 space-y-5">
              <div className="bg-[#f4f2fd] p-3 rounded-2xl border border-[#eeedf7] text-[11.5px] text-[#00668a] flex gap-2">
                <Info size={14} className="shrink-0 mt-0.5" />
                <span>คุณสามารถแก้ไขข้อความหัวข้อต่างๆ ของส่วนแสดงผลหลัก เมนู และแถบด้านบนได้ โดยข้อมูลทั้งหมดจะถูกบันทึกแบบออฟไลน์และมีผลทันทีหลังจากกดบันทึก</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                {/* Column 1: Core Branding & Banner */}
                <div className="space-y-4">
                  <h4 className="text-[11px] font-bold text-[#00668a] uppercase tracking-wider border-b border-slate-100 pb-1.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00668a]"></span>
                    ส่วนหัวเว็บบล็อกหลักและแบนเนอร์
                  </h4>

                  {/* 1. English Web Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      1. ชื่อหลักภาษาอังกฤษ (แถบด้านบน)
                    </label>
                    <input
                      type="text"
                      required
                      value={tempSiteTitleEn}
                      onChange={(e) => setTempSiteTitleEn(e.target.value)}
                      placeholder="เช่น SESAO Sakon Nakhon"
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>

                  {/* 2. Thai Web Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      2. ชื่อหลักภาษาไทย (แถบด้านบน)
                    </label>
                    <input
                      type="text"
                      required
                      value={tempSiteTitleTh}
                      onChange={(e) => setTempSiteTitleTh(e.target.value)}
                      placeholder="เช่น สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาสกลนคร"
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>

                  {/* 3. Banner Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      3. หัวข้อแบนเนอร์หลัก (Banner Title)
                    </label>
                    <input
                      type="text"
                      required
                      value={tempBannerTitle}
                      onChange={(e) => setTempBannerTitle(e.target.value)}
                      placeholder="เช่น โครงการตามแผนปฏิบัติการ 2569"
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>

                  {/* 4. Banner Subtitle */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      4. คำอธิบายใต้แบนเนอร์ (Banner Subtitle)
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={tempBannerSubtitle}
                      onChange={(e) => setTempBannerSubtitle(e.target.value)}
                      placeholder="เช่น โครงการตามแผนปฏิบัติการ ประจำปีงบประมาณ พ.ศ.2569 สพม.สกลนคร"
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition resize-none"
                    />
                  </div>
                </div>

                {/* Column 2: Specific Menu & Tab Headers */}
                <div className="space-y-4">
                  <h4 className="text-[11px] font-bold text-[#fea619] uppercase tracking-wider border-b border-slate-100 pb-1.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fea619]"></span>
                    หัวข้อประจำแต่ละหน้าเมนู / เซกชัน
                  </h4>

                  {/* Tab News Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      5. หัวข้อส่วนข่าวสารและประกาศ
                    </label>
                    <input
                      type="text"
                      required
                      value={tempTabNewsTitle}
                      onChange={(e) => setTempTabNewsTitle(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>

                  {/* Tab Planning Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      6. หัวข้อส่วนนโยบายและแผน
                    </label>
                    <input
                      type="text"
                      required
                      value={tempTabPlanningTitle}
                      onChange={(e) => setTempTabPlanningTitle(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>

                  {/* Tab Projects Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      7. หัวข้อหน้าทะเบียนโครงการ
                    </label>
                    <input
                      type="text"
                      required
                      value={tempTabProjectsTitle}
                      onChange={(e) => setTempTabProjectsTitle(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>

                  {/* Tab Personnel Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      8. หัวข้อหน้าทำเนียบบุคลากร
                    </label>
                    <input
                      type="text"
                      required
                      value={tempTabPersonnelTitle}
                      onChange={(e) => setTempTabPersonnelTitle(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>

                  {/* Tab Statistics Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      9. หัวข้อหน้าสถิติและวิเคราะห์แผน
                    </label>
                    <input
                      type="text"
                      required
                      value={tempTabStatisticsTitle}
                      onChange={(e) => setTempTabStatisticsTitle(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>

                  {/* Tab Contact Title */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase">
                      10. หัวข้อแบบฟอร์มติดต่อสอบถาม
                    </label>
                    <input
                      type="text"
                      required
                      value={tempTabContactTitle}
                      onChange={(e) => setTempTabContactTitle(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-300 rounded-xl outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/20 transition"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowEditHeadersModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-[#00668a] to-[#38bdf8] text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition"
                >
                  บันทึกการตั้งค่าหัวข้อ
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}


      {/* --- MODAL 1: STAFF LOGIN MODAL --- */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-gradient-to-r from-[#00668a] to-[#38bdf8] p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Lock size={18} />
                <h3 className="font-display font-bold text-sm">เข้าสู่ระบบสำหรับเจ้าหน้าที่ (Staff Login)</h3>
              </div>
              <button 
                onClick={() => { setShowLoginModal(false); setLoginError(''); }}
                className="hover:bg-white/10 p-1.5 rounded-lg text-white transition"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleLogin} className="p-6 space-y-4">
              {loginError && (
                <div className="p-3 bg-rose-50 border border-rose-100 text-rose-900 rounded-lg text-[11px] font-semibold flex items-center gap-2">
                  <AlertCircle size={14} className="text-rose-600 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div className="bg-[#f4f2fd] p-3 rounded-xl border border-[#eeedf7] text-[11px] text-[#00668a] flex gap-2">
                <Info size={14} className="shrink-0 mt-0.5" />
                <span>บัญชีทดสอบระบบเสมือน: ชื่อผู้ใช้ <strong>admin</strong> และ รหัสผ่าน <strong>admin</strong></span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Username / ชื่อบัญชี</label>
                <input
                  type="text"
                  required
                  placeholder="กรอกชื่อบัญชีเจ้าหน้าที่"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-xl focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/10 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Password / รหัสผ่าน</label>
                <input
                  type="password"
                  required
                  placeholder="กรอกรหัสผ่านเจ้าหน้าที่"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-xl focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a]/10 outline-none transition"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#00668a] hover:bg-[#004c69] text-white py-2.5 rounded-xl text-xs font-bold shadow transition"
              >
                ยืนยันการลงชื่อเข้าใช้งาน
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- MODAL 2: ADD PROJECT FORM MODAL --- */}
      {showAddProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-slate-900 p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                {editingProject ? <Edit3 size={18} /> : <Plus size={18} />}
                <h3 className="font-display font-bold text-sm">
                  {editingProject ? 'แก้ไขข้อมูลโครงการ' : 'เพิ่มโครงการใหม่ในแผนปฏิบัติการ'}
                </h3>
              </div>
              <button 
                onClick={() => {
                  setShowAddProjectModal(false);
                  setEditingProject(null);
                  setNewProject({
                    nameThai: '', nameEng: '', code: '', budget: 500000, spent: 0, status: 'ongoing', department: 'กลุ่มนโยบายและแผน', manager: '', description: '', startDate: '2026-07-01', endDate: '2027-06-30'
                  });
                }}
                className="hover:bg-white/10 p-1.5 rounded-lg text-white transition"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">รหัสโครงการ (Code) *</label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น SKN-2024-009"
                    value={newProject.code}
                    onChange={(e) => setNewProject({ ...newProject, code: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">ผู้รับผิดชอบโครงการ *</label>
                  <input
                    type="text"
                    required
                    placeholder="ชื่อผู้ดูแลโครงการ"
                    value={newProject.manager}
                    onChange={(e) => setNewProject({ ...newProject, manager: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">ชื่อโครงการภาษาไทย *</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น โครงการเสริมสร้างการเรียนรู้วิทยาศาสตร์"
                  value={newProject.nameThai}
                  onChange={(e) => setNewProject({ ...newProject, nameThai: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">ชื่อโครงการภาษาอังกฤษ *</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น Science Learning Enhancement Initiative"
                  value={newProject.nameEng}
                  onChange={(e) => setNewProject({ ...newProject, nameEng: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">งบประมาณตั้งต้น (฿) *</label>
                  <input
                    type="number"
                    required
                    value={newProject.budget}
                    onChange={(e) => setNewProject({ ...newProject, budget: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">งบประมาณที่เบิกจ่ายแล้ว (฿) *</label>
                  <input
                    type="number"
                    required
                    value={newProject.spent}
                    onChange={(e) => setNewProject({ ...newProject, spent: Number(e.target.value) })}
                    className={`w-full px-3 py-2 text-xs bg-slate-50 border rounded-lg outline-none transition ${newProject.spent > newProject.budget ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500/20' : 'border-[#bdc8d1] focus:border-[#00668a]'}`}
                  />
                  {newProject.spent > newProject.budget && (
                    <p className="text-red-500 text-[10px] mt-1 font-semibold flex items-center gap-1">
                      <AlertCircle size={10} /> ยอดเบิกจ่ายสะสมเกินงบประมาณตั้งต้น
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">สถานะโครงการ</label>
                  <select
                    value={newProject.status}
                    onChange={(e) => setNewProject({ ...newProject, status: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  >
                    <option value="not_started">ยังไม่เริ่ม</option>
                    <option value="ongoing">กำลังดำเนินการ</option>
                    <option value="completed">ดำเนินการเสร็จสิ้น</option>
                    <option value="cancelled">ยกเลิกการดำเนินงาน</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">กลุ่มงานรับผิดชอบ</label>
                  <input
                    type="text"
                    value={newProject.department}
                    onChange={(e) => setNewProject({ ...newProject, department: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">คำอธิบายและแนวทางการประเมินผล</label>
                <textarea
                  rows={3}
                  placeholder="กรอกรายละเอียดสังเขปวัตถุประสงค์โครงการ..."
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={newProject.spent > newProject.budget}
                className={`w-full text-white py-2.5 rounded-xl text-xs font-bold shadow transition ${newProject.spent > newProject.budget ? 'bg-slate-400 cursor-not-allowed' : 'bg-[#00668a] hover:bg-[#004c69]'}`}
              >
                บันทึกโครงการเข้าระบบปฏิบัติงาน
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- MODAL: IMPORT PROJECTS FROM FILE --- */}
      {showImportProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-100 animate-fade-in"
          >
            <div className="bg-amber-600 p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Upload size={18} />
                <h3 className="font-display font-bold text-sm">นำเข้าข้อมูลโครงการจากไฟล์</h3>
              </div>
              <button 
                onClick={() => setShowImportProjectModal(false)}
                className="hover:bg-white/10 p-1.5 rounded-lg text-white transition"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <h4 className="text-xs font-bold text-slate-800">ขั้นตอนการนำเข้าไฟล์ข้อมูลโครงการ:</h4>
                <ol className="list-decimal list-inside text-[11px] text-slate-600 space-y-1.5 leading-relaxed">
                  <li>ดาวน์โหลดเทมเพลตไฟล์ตามรูปแบบที่ต้องการด้านล่าง</li>
                  <li>กรอกหรือจัดข้อมูลโครงการในเครื่องของคุณให้ตรงตามหัวข้อคอลัมน์</li>
                  <li>ลากไฟล์มาวางในพื้นที่อัปโหลด หรือคลิกเพื่อเลือกไฟล์เพื่ออัปโหลด (.json หรือ .csv)</li>
                </ol>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    onClick={handleDownloadJSONTemplate}
                    className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-[10px] font-semibold px-3 py-1.5 rounded-lg transition"
                  >
                    <Download size={12} />
                    <span>ดาวน์โหลดเทมเพลต JSON</span>
                  </button>
                  <button
                    onClick={handleDownloadCSVTemplate}
                    className="flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-[10px] font-semibold px-3 py-1.5 rounded-lg transition"
                  >
                    <Download size={12} />
                    <span>ดาวน์โหลดเทมเพลต CSV</span>
                  </button>
                </div>
              </div>

              <div 
                className={`relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition duration-200 cursor-pointer ${
                  dragActive 
                    ? 'border-amber-500 bg-amber-50/50' 
                    : 'border-slate-300 hover:border-amber-500 hover:bg-slate-50/50'
                }`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById('import-file-selector')?.click()}
              >
                <input 
                  type="file" 
                  id="import-file-selector"
                  className="hidden" 
                  accept=".json,.csv"
                  onChange={handleFileInputChange}
                />
                <div className="p-4 bg-amber-100 text-amber-700 rounded-2xl shadow-sm mb-3">
                  <Upload size={24} />
                </div>
                <h5 className="font-bold text-xs text-slate-800">ลากไฟล์ข้อมูลมาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์</h5>
                <p className="text-[10px] text-slate-400 mt-1">รองรับไฟล์รูปแบบ .json หรือ .csv ขนาดไม่เกิน 5MB</p>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowImportProjectModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition"
                >
                  ยกเลิก
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* --- MODAL 3: ADD NEWS FORM MODAL --- */}
      {showAddNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-slate-900 p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Plus size={18} />
                <h3 className="font-display font-bold text-sm">เผยแพร่ข่าวสารและประกาศใหม่</h3>
              </div>
              <button 
                onClick={() => setShowAddNewsModal(false)}
                className="hover:bg-white/10 p-1.5 rounded-lg text-white transition"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleAddNews} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">ประเภทข่าวสาร (Category) *</label>
                  <select
                    value={newNews.category}
                    onChange={(e) => setNewNews({ ...newNews, category: e.target.value as any })}
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  >
                    <option value="Announcement">Announcement (ประกาศทั่วไป)</option>
                    <option value="Policy">Policy (คำสั่งนโยบาย)</option>
                    <option value="Report">Report (รายงานเผยแพร่)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">ภาพหน้าปกข่าว (Unsplash URL หรือปล่อยว่าง)</label>
                  <input
                    type="text"
                    placeholder="https://..."
                    value={newNews.imageUrl}
                    onChange={(e) => setNewNews({ ...newNews, imageUrl: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">หัวข้อหลักข่าวสาร (Title) *</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น สพม.สกลนคร ประกาศเปิดตัวหลักสูตร AI ศึกษาภาคปฏิบัติ"
                  value={newNews.title}
                  onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">เนื้อหาเกริ่นนำสั้น (Short Summary) *</label>
                <input
                  type="text"
                  required
                  placeholder="คำอธิบายเบื้องต้นความยาวไม่เกิน 2 ประโยคสำหรับแสดงบนหน้าการ์ดหลัก"
                  value={newNews.description}
                  onChange={(e) => setNewNews({ ...newNews, description: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">เนื้อหารายละเอียดข่าวตัวเต็ม (Content Body) *</label>
                <textarea
                  required
                  rows={6}
                  placeholder="กรอกข่าวสารรายละเอียดอย่างครบถ้วน (รองรับการขึ้นบรรทัดใหม่)..."
                  value={newNews.content}
                  onChange={(e) => setNewNews({ ...newNews, content: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#00668a] hover:bg-[#004c69] text-white py-2.5 rounded-xl text-xs font-bold shadow transition"
              >
                เผยแพร่ประกาศทันที
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- MODAL 4: ADD DOCUMENT MODAL --- */}
      {showAddDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-slate-900 p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                {editingDoc ? <Edit3 size={18} /> : <Plus size={18} />}
                <h3 className="font-display font-bold text-sm">{editingDoc ? 'แก้ไขข้อมูลเอกสาร' : 'เพิ่มเอกสารเผยแพร่ใหม่'}</h3>
              </div>
              <button 
                onClick={() => { setShowAddDocModal(false); setEditingDoc(null); }}
                className="hover:bg-white/10 p-1.5 rounded-lg text-white transition"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveDoc} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">หมวดหมู่เอกสาร *</label>
                <select
                  value={newDoc.category}
                  onChange={(e) => setNewDoc({ ...newDoc, category: e.target.value as any })}
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                >
                  <option value="policy">Educational Policy (นโยบายการศึกษา)</option>
                  <option value="strategy">Strategic Plans (แผนยุทธศาสตร์)</option>
                  <option value="manual">Operational Manuals (คู่มือปฏิบัติการ)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">ไฟล์ PDF *</label>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handlePdfUpload}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-[10px] file:font-semibold file:bg-[#00668a] file:text-white hover:file:bg-[#004c69]"
                />
                {newDoc.fileUrl && newDoc.fileUrl !== '#' && (
                  <p className="text-[10px] text-emerald-600 mt-1 font-semibold flex items-center gap-1">
                    <CheckCircle2 size={10} /> อัปโหลดไฟล์แล้ว ({newDoc.fileSize})
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">ชื่อไฟล์เอกสารหลัก *</label>
                <input
                  type="text"
                  required
                  placeholder="เช่น คู่มือการทำวิจัยและนวัตกรรมมัธยมศึกษา"
                  value={newDoc.title}
                  onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">คำอธิบายย่อวัตถุประสงค์ *</label>
                <input
                  type="text"
                  required
                  placeholder="คำอธิบายถึงระเบียบข้อบังคับฉบับนี้ย่อ"
                  value={newDoc.description}
                  onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })}
                  className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">เวอร์ชันไฟล์</label>
                  <input
                    type="text"
                    value={newDoc.version}
                    onChange={(e) => setNewDoc({ ...newDoc, version: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">ขนาดไฟล์ (MB)</label>
                  <input
                    type="text"
                    value={newDoc.fileSize}
                    onChange={(e) => setNewDoc({ ...newDoc, fileSize: e.target.value })}
                    className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-[#bdc8d1] rounded-lg focus:border-[#00668a] outline-none transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#00668a] hover:bg-[#004c69] text-white py-2.5 rounded-xl text-xs font-bold shadow transition"
              >
                บันทึกเอกสารและเปิดให้ดาวน์โหลด
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- MODAL: ADD/EDIT PERSONNEL --- */}
      {showPersonnelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-[#00668a] p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <User size={18} />
                <h3 className="font-display font-bold text-sm">
                  {editingPersonnel ? 'แก้ไขข้อมูลบุคลากร' : 'เพิ่มข้อมูลบุคลากรใหม่'}
                </h3>
              </div>
              <button 
                onClick={() => setShowPersonnelModal(false)}
                className="hover:bg-white/10 p-1.5 rounded-lg text-white transition"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSavePersonnel} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700">ชื่อ-นามสกุล <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={personnelFormData.name || ''}
                    onChange={(e) => setPersonnelFormData({...personnelFormData, name: e.target.value})}
                    placeholder="นายวิชาการ พลศึกษา"
                    className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a] bg-slate-50 focus:bg-white transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700">ตำแหน่ง <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={personnelFormData.position || ''}
                    onChange={(e) => setPersonnelFormData({...personnelFormData, position: e.target.value})}
                    placeholder="ผู้อำนวยการกลุ่ม"
                    className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a] bg-slate-50 focus:bg-white transition"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-700">กลุ่มงาน/ฝ่าย</label>
                <input
                  type="text"
                  value={personnelFormData.department || ''}
                  onChange={(e) => setPersonnelFormData({...personnelFormData, department: e.target.value})}
                  placeholder="กลุ่มนโยบายและแผน"
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a] bg-slate-50 focus:bg-white transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700">อีเมล</label>
                  <input
                    type="email"
                    value={personnelFormData.email || ''}
                    onChange={(e) => setPersonnelFormData({...personnelFormData, email: e.target.value})}
                    placeholder="email@example.com"
                    className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a] bg-slate-50 focus:bg-white transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-700">เบอร์โทรศัพท์</label>
                  <input
                    type="text"
                    value={personnelFormData.phone || ''}
                    onChange={(e) => setPersonnelFormData({...personnelFormData, phone: e.target.value})}
                    placeholder="08X-XXX-XXXX"
                    className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a] bg-slate-50 focus:bg-white transition"
                  />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-700">URL รูปภาพ (Image URL)</label>
                <input
                  type="text"
                  value={personnelFormData.imageUrl || ''}
                  onChange={(e) => setPersonnelFormData({...personnelFormData, imageUrl: e.target.value})}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-[#00668a] focus:ring-1 focus:ring-[#00668a] bg-slate-50 focus:bg-white transition"
                />
                <p className="text-[9px] text-slate-400">แนะนำให้ใช้รูปถ่ายขนาด 1:1 หรือรูปถ่ายหน้าตรงเพื่อให้การแสดงผลสวยงาม</p>
                {personnelFormData.imageUrl && (
                  <div className="mt-2 flex justify-center">
                     <img 
                       src={personnelFormData.imageUrl} 
                       alt="Preview" 
                       className="h-16 w-16 rounded-xl object-cover border border-slate-200" 
                       referrerPolicy="no-referrer"
                     />
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPersonnelModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="bg-[#00668a] hover:bg-[#004c69] text-white px-5 py-2 rounded-xl text-xs font-bold shadow transition"
                >
                  บันทึกข้อมูล
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- MODAL 5: DETAIL READERS --- */}
      {/* 5A: News Reader Modal */}
      {activeNewsDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]"
          >
            {/* Header image background */}
            <div className="relative h-56 bg-slate-100 shrink-0">
              <img 
                src={activeNewsDetail.imageUrl} 
                alt={activeNewsDetail.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <button 
                onClick={() => setActiveNewsDetail(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full transition"
              >
                <X size={16} />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide ${
                  activeNewsDetail.category === 'Announcement' ? 'bg-[#38bdf8]' : activeNewsDetail.category === 'Policy' ? 'bg-[#fea619]' : 'bg-[#30c88f]'
                }`}>
                  {activeNewsDetail.category}
                </span>
                <h3 className="text-base md:text-lg font-display font-bold mt-2 leading-snug drop-shadow-md">
                  {activeNewsDetail.title}
                </h3>
              </div>
            </div>

            {/* Content body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs leading-relaxed text-slate-700">
              <div className="flex justify-between text-[10px] text-slate-400 font-bold border-b border-slate-100 pb-3">
                <span className="flex items-center gap-1"><Calendar size={12} /> เผยแพร่เมื่อ: {activeNewsDetail.date}</span>
                <span className="flex items-center gap-1"><Eye size={12} /> ยอดผู้เข้าชม: {activeNewsDetail.views + 120} ครั้ง</span>
              </div>

              <div className="space-y-3 whitespace-pre-wrap leading-relaxed text-[#3e484f]">
                {activeNewsDetail.content}
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 italic">
                <span>ประกาศอย่างเป็นทางการ สพม. สกลนคร</span>
                <span>กลุ่มนโยบายและแผนงาน</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* 5B: Document Details Portal Preview */}
      {activeDocDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-[#fbf8ff] p-5 border-b border-[#eeedf7] flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-[#00668a]/10 rounded-lg text-[#00668a]">
                  <FileText size={16} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xs text-slate-950">เอกสารราชการเผยแพร่</h3>
                  <span className="text-[9px] text-slate-400">ระบบคลังข้อบังคับอิเล็กทรอนิกส์</span>
                </div>
              </div>
              <button 
                onClick={() => setActiveDocDetail(null)}
                className="hover:bg-slate-100 p-1.5 rounded-lg text-slate-400 transition"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">ชื่อเอกสาร</span>
                <h4 className="text-xs font-bold text-slate-900 leading-snug">{activeDocDetail.title}</h4>
              </div>

              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">รายละเอียดและนัยสำคัญ</span>
                <p className="text-[11px] text-[#3e484f] leading-relaxed">{activeDocDetail.description}</p>
              </div>

              {activeDocDetail.fileUrl && activeDocDetail.fileUrl !== '#' && (
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1">ตัวอย่างเอกสาร (Preview)</span>
                  <div className="w-full h-64 border border-[#bdc8d1] rounded-lg overflow-hidden bg-slate-50">
                    <iframe 
                      src={activeDocDetail.fileUrl} 
                      className="w-full h-full" 
                      title="PDF Preview"
                    ></iframe>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 bg-[#fbf8ff] p-3 rounded-xl border border-[#eeedf7] text-[10px] text-slate-500 font-semibold">
                <div>
                  <span className="text-slate-400 block text-[9px]">เวอร์ชันจัดเก็บ</span>
                  <span className="text-slate-700">{activeDocDetail.version}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">ขนาดไฟล์</span>
                  <span className="text-slate-700">{activeDocDetail.fileSize}</span>
                </div>
                <div className="mt-2">
                  <span className="text-slate-400 block text-[9px]">อัปเดตล่าสุด</span>
                  <span className="text-slate-700">{activeDocDetail.updateDate}</span>
                </div>
                <div className="mt-2">
                  <span className="text-slate-400 block text-[9px]">ยอดดาวน์โหลดคิวสะสม</span>
                  <span className="text-slate-700">{activeDocDetail.downloadCount} ครั้ง</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => { handleDownloadDoc(activeDocDetail.id, activeDocDetail.title); setActiveDocDetail(null); }}
                  className="flex-1 bg-[#00668a] hover:bg-[#004c69] text-white py-2 rounded-xl text-xs font-bold shadow transition flex items-center justify-center gap-1"
                >
                  <Download size={13} />
                  <span>ดาวน์โหลดไฟล์ PDF</span>
                </button>
                <button
                  onClick={() => { showToast('กำลังเปิดไฟล์ PDF เสมือน...', 'info'); setActiveDocDetail(null); }}
                  className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-[#bdc8d1] rounded-xl text-xs font-bold text-slate-700 transition"
                >
                  ดูตัวอย่าง
                </button>
                {isLoggedIn && (
                  <button
                    onClick={(e) => { 
                      handleDeleteDoc(activeDocDetail.id, e); 
                      setActiveDocDetail(null); 
                    }}
                    className="px-3 py-2 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-xs font-bold text-red-600 transition flex items-center justify-center"
                    title="ลบเอกสาร"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* 5C: Project Detail Reader Modal */}
      {activeProjectDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-[#fbf8ff] p-5 border-b border-[#eeedf7] flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-[#00668a]/10 rounded-lg text-[#00668a]">
                  <FileSpreadsheet size={16} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xs text-slate-950">รายละเอียดโครงการ (Project Brief)</h3>
                  <span className="text-[9px] text-slate-400">ระบบควบคุมประเมินผลแผนปฏิบัติการ</span>
                </div>
              </div>
              <button 
                onClick={() => setActiveProjectDetail(null)}
                className="hover:bg-slate-100 p-1.5 rounded-lg text-slate-400 transition"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs leading-relaxed">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">ชื่อโครงการ</span>
                <h4 className="text-sm font-bold text-slate-900 leading-snug">{activeProjectDetail.nameThai}</h4>
                <p className="text-[10px] text-slate-400 leading-tight italic mt-0.5">{activeProjectDetail.nameEng}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-[#fbf8ff] p-3 rounded-xl border border-[#eeedf7] font-semibold text-slate-600">
                <div>
                  <span className="text-slate-400 block text-[9px]">รหัสควบคุม</span>
                  <span className="text-slate-700 font-mono text-[10px]">{activeProjectDetail.code}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px]">สถานะดำเนินการ</span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] mt-0.5 ${
                    activeProjectDetail.status === 'completed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : activeProjectDetail.status === 'ongoing'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {activeProjectDetail.status === 'completed' ? 'เสร็จสิ้น' : activeProjectDetail.status === 'ongoing' ? 'กำลังดำเนินการ' : 'ยังไม่เริ่ม'}
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-slate-400 block text-[9px]">งบประมาณตั้งไว้</span>
                  <span className="text-slate-700">฿{activeProjectDetail.budget.toLocaleString()}</span>
                </div>
                <div className="mt-2">
                  <span className="text-slate-400 block text-[9px]">ยอดเบิกจ่ายแล้ว</span>
                  <span className="text-slate-700">฿{activeProjectDetail.spent.toLocaleString()}</span>
                </div>
                <div className="mt-2">
                  <span className="text-slate-400 block text-[9px]">ผู้รับผิดชอบโครงการ</span>
                  <span className="text-slate-700">{activeProjectDetail.manager}</span>
                </div>
                <div className="mt-2">
                  <span className="text-slate-400 block text-[9px]">กลุ่มงานเจ้าของเรื่อง</span>
                  <span className="text-slate-700 text-[10px] leading-tight block">{activeProjectDetail.department}</span>
                </div>
              </div>

              {isProjectAlert(activeProjectDetail) && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-950 flex gap-2">
                  <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <h5 className="font-bold text-[11px] text-amber-800">แจ้งเตือนข้อตรวจพบความเสี่ยงล่าช้า (Project Risk Alert)</h5>
                    <p className="text-[10px] text-amber-700 mt-0.5 leading-relaxed">
                      โครงการมีประสิทธิภาพการใช้งบประมาณต่ำกว่าเกณฑ์ควบคุม โดยเบิกจ่ายไปเพียง {Math.round((activeProjectDetail.spent / activeProjectDetail.budget) * 100)}% และระยะเวลาดำเนินโครงการเหลือไม่ถึง 30 วัน หรือเกินกำหนดสัญญาแล้ว ({getDaysRemaining(activeProjectDetail.endDate) < 0 ? `เกินกำหนดสัญญามาแล้ว ${Math.abs(getDaysRemaining(activeProjectDetail.endDate))} วัน` : `เหลือสัญญาอีกเพียง ${getDaysRemaining(activeProjectDetail.endDate)} วัน`})
                    </p>
                  </div>
                </div>
              )}

              {/* Financial Progress Bar */}
              <div className="bg-[#fbf8ff] border border-[#eeedf7] rounded-xl p-4">
                <span className="text-[10px] font-bold text-slate-700 mb-2 block flex items-center justify-between">
                  <span>ความก้าวหน้าในการเบิกจ่าย (Financial Utilization)</span>
                  <span className="text-[#00668a]">{activeProjectDetail.budget > 0 ? Math.round((activeProjectDetail.spent / activeProjectDetail.budget) * 100) : 0}%</span>
                </span>
                <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      (activeProjectDetail.spent / activeProjectDetail.budget) > 0.8 ? 'bg-rose-500' :
                      (activeProjectDetail.spent / activeProjectDetail.budget) > 0.5 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min((activeProjectDetail.spent / (activeProjectDetail.budget || 1)) * 100, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 mt-2 font-medium">
                  <span>เบิกจ่ายไปแล้ว ฿{activeProjectDetail.spent.toLocaleString()}</span>
                  <span>งบประมาณ ฿{activeProjectDetail.budget.toLocaleString()}</span>
                </div>
              </div>

              {/* Time Progress Bar */}
              <div className="bg-[#fbf8ff] border border-[#eeedf7] rounded-xl p-4 mt-3">
                <span className="text-[10px] font-bold text-slate-700 mb-2 block flex items-center justify-between">
                  <span>ความก้าวหน้าด้านระยะเวลา (Time Elapsed)</span>
                  <span className="text-amber-600">
                    {(() => {
                      const start = new Date(activeProjectDetail.startDate).getTime();
                      const end = new Date(activeProjectDetail.endDate).getTime();
                      const now = new Date().getTime();
                      if (now < start) return '0%';
                      if (now > end) return '100%';
                      return Math.round(((now - start) / (end - start)) * 100) + '%';
                    })()}
                  </span>
                </span>
                <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden relative">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 bg-amber-500"
                    style={{ width: (() => {
                      const start = new Date(activeProjectDetail.startDate).getTime();
                      const end = new Date(activeProjectDetail.endDate).getTime();
                      const now = new Date().getTime();
                      if (now < start) return '0%';
                      if (now > end) return '100%';
                      return Math.round(((now - start) / (end - start)) * 100) + '%';
                    })() }}
                  ></div>
                  
                  {/* Today marker if active */}
                  {(() => {
                    const start = new Date(activeProjectDetail.startDate).getTime();
                    const end = new Date(activeProjectDetail.endDate).getTime();
                    const now = new Date().getTime();
                    if (now >= start && now <= end) {
                      const percent = ((now - start) / (end - start)) * 100;
                      return (
                        <div 
                          className="absolute top-0 bottom-0 w-0.5 bg-slate-900 z-10"
                          style={{ left: `${percent}%` }}
                          title="วันนี้ (Today)"
                        ></div>
                      );
                    }
                    return null;
                  })()}
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 mt-2 font-medium">
                  <span>เริ่ม: {activeProjectDetail.startDate}</span>
                  <span>สิ้นสุด: {activeProjectDetail.endDate}</span>
                </div>
              </div>

              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">วัตถุประสงค์และผลสัมฤทธิ์</span>
                <p className="text-[11px] text-[#3e484f] leading-relaxed">{activeProjectDetail.description || 'ไม่มีวัตถุประสงค์เพิ่มเติม'}</p>
              </div>

              {activeProjectDetail.auditLogs && activeProjectDetail.auditLogs.length > 0 && (
                <div className="mt-4 border-t border-slate-100 pt-4">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-2 flex items-center gap-1">
                    <History size={12} className="text-slate-400" />
                    ประวัติการแก้ไขข้อมูล (Audit Log)
                  </span>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden max-h-40 overflow-y-auto custom-scrollbar">
                    <table className="w-full text-[10px] text-left">
                      <thead className="bg-slate-100/80 sticky top-0">
                        <tr>
                          <th className="px-3 py-2 font-semibold text-slate-600">วันเวลา</th>
                          <th className="px-3 py-2 font-semibold text-slate-600">ผู้ดำเนินการ</th>
                          <th className="px-3 py-2 font-semibold text-slate-600">การเปลี่ยนแปลง</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeProjectDetail.auditLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-white transition-colors">
                            <td className="px-3 py-2 text-slate-500 whitespace-nowrap">{log.timestamp}</td>
                            <td className="px-3 py-2 text-slate-700 font-medium whitespace-nowrap">{log.executor}</td>
                            <td className="px-3 py-2 text-slate-600">{log.details}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex gap-2">
                <button
                  onClick={() => handlePrintProjectDetail(activeProjectDetail)}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                >
                  <Printer size={13} />
                  <span>พิมพ์เอกสารสรุป</span>
                </button>
                <button
                  onClick={() => { showToast('กำลังประมวลผลข้อมูลการประเมิน...', 'info'); setActiveProjectDetail(null); }}
                  className="flex-1 bg-[#00668a] hover:bg-[#004c69] text-white py-2 px-3 rounded-xl text-xs font-bold transition text-center"
                >
                  รายงานปัญหา / ความคืบหน้า
                </button>
                <button
                  onClick={(e) => {
                    handleDeleteProject(activeProjectDetail.id, e);
                    setActiveProjectDetail(null);
                  }}
                  className="flex-none bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl text-xs font-bold transition flex items-center justify-center shadow"
                  title="ลบโครงการ"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
