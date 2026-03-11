'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from './portfolio.module.css';

const initialProjects = [
  {
    id: 1,
    title: 'Navy Blue Cotton Yarn Batch',
    before: '#e8d5b7',
    after: '#1b3a6e',
    yarnType: 'Cotton Yarn (Combed)',
    colorUsed: 'Navy Blue (Pantone 19-4024)',
    quantity: '2,500 kg',
    clientIndustry: 'Garment Manufacturing',
    description: 'Large batch dyeing for a major garment export house. Achieved consistent Navy Blue across all 2,500kg with ΔE < 0.3.',
    date: '2024-02',
  },
  {
    id: 2,
    title: 'Crimson Red Polyester Blend',
    before: '#f5e8da',
    after: '#9b1c1c',
    yarnType: 'Polyester-Cotton Blend (65/35)',
    colorUsed: 'Crimson Red (Pantone 19-1664)',
    quantity: '1,200 kg',
    clientIndustry: 'Textile Exporter',
    description: 'Precision disperse-reactive combination dyeing for premium fashion brand\'s signature color.',
    date: '2024-01',
  },
  {
    id: 3,
    title: 'Forest Green Silk Yarn',
    before: '#f0e6d3',
    after: '#1a4d2e',
    yarnType: 'Silk Yarn (Mulberry)',
    colorUsed: 'Forest Green (Pantone 18-0430)',
    quantity: '800 kg',
    clientIndustry: 'Bridal & Occasion Wear',
    description: 'Delicate acid dyeing process for premium mulberry silk. Perfect color depth with brilliant sheen retained.',
    date: '2023-12',
  },
  {
    id: 4,
    title: 'Golden Amber Viscose Batch',
    before: '#f7f3ee',
    after: '#c8841e',
    yarnType: 'Viscose/Rayon Yarn',
    colorUsed: 'Golden Amber (Custom)',
    quantity: '3,000 kg',
    clientIndustry: 'Home Textile Manufacturer',
    description: 'High-volume reactive dyeing for luxury home textile collection. Warm amber tones with excellent light fastness.',
    date: '2023-11',
  },
  {
    id: 5,
    title: 'Dusty Rose Sample Collection',
    before: '#f0e6d3',
    after: '#c27d8e',
    yarnType: 'Cotton Yarn (Carded)',
    colorUsed: 'Dusty Rose (Pantone 14-1912)',
    quantity: '150 kg',
    clientIndustry: 'Fashion Designer',
    description: 'Sample dyeing series for spring collection. 8 graduating rose shades for designer evaluation.',
    date: '2023-10',
  },
  {
    id: 6,
    title: 'Indigo Denim Yarn Processing',
    before: '#ddd5c8',
    after: '#1a1040',
    yarnType: 'Cotton Yarn (Ring Spun)',
    colorUsed: 'Indigo (Vat Dye)',
    quantity: '5,000 kg',
    clientIndustry: 'Denim Manufacturer',
    description: 'Traditional vat-based indigo dyeing with modern process controls. Authentic denim character with superior consistency.',
    date: '2023-09',
  },
];

export default function PortfolioPage() {
  const [projects, setProjects] = useState(initialProjects);
  const [showAdmin, setShowAdmin] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [newProject, setNewProject] = useState({
    title: '', yarnType: '', colorUsed: '', quantity: '', clientIndustry: '', description: '',
    before: '#f0e6d3', after: '#1a1040',
  });

  const handleAdd = () => {
    if (!newProject.title || !newProject.yarnType) return;
    setProjects(prev => [{
      ...newProject,
      id: Date.now(),
      date: new Date().toISOString().slice(0, 7),
    }, ...prev]);
    setNewProject({ title: '', yarnType: '', colorUsed: '', quantity: '', clientIndustry: '', description: '', before: '#f0e6d3', after: '#1a1040' });
    setShowAdmin(false);
  };

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOrb} />
        <div className={styles.heroContent}>
          <div className="section-badge">Our Portfolio</div>
          <h1 className={styles.heroTitle}>Completed <span className="gradient-text">Dyeing Works</span></h1>
          <p className={styles.heroSubtext}>
            A showcase of our yarn dyeing excellence — explore before & after comparisons, 
            project details, and quality outcomes across various client industries.
          </p>
        </div>
      </section>

      {/* Admin Toggle */}
      <div className={styles.adminBar}>
        <div className={styles.adminBarInner}>
          <span className={styles.projectCount}>{projects.length} Projects Showcased</span>
          <button
            className={styles.adminBtn}
            onClick={() => setShowAdmin(!showAdmin)}
            id="admin-toggle-btn"
          >
            {showAdmin ? '✕ Close Admin' : '+ Add Project'}
          </button>
        </div>
      </div>

      {/* Admin Upload Module */}
      {showAdmin && (
        <section className={styles.adminSection}>
          <div className={styles.container}>
            <div className={styles.adminCard}>
              <h2 className={styles.adminTitle}>Add New Completed Project</h2>
              <div className={styles.adminGrid}>
                <div className={styles.field}>
                  <label className={styles.label}>Project Title *</label>
                  <input className={styles.input} placeholder="e.g., Navy Blue Cotton Batch" value={newProject.title} onChange={e => setNewProject(p => ({ ...p, title: e.target.value }))} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Yarn Type</label>
                  <input className={styles.input} placeholder="e.g., Cotton Ring Spun" value={newProject.yarnType} onChange={e => setNewProject(p => ({ ...p, yarnType: e.target.value }))} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Color Used</label>
                  <input className={styles.input} placeholder="e.g., Navy Blue Pantone 19-4024" value={newProject.colorUsed} onChange={e => setNewProject(p => ({ ...p, colorUsed: e.target.value }))} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Quantity</label>
                  <input className={styles.input} placeholder="e.g., 2,500 kg" value={newProject.quantity} onChange={e => setNewProject(p => ({ ...p, quantity: e.target.value }))} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Client Industry</label>
                  <input className={styles.input} placeholder="e.g., Garment Manufacturing" value={newProject.clientIndustry} onChange={e => setNewProject(p => ({ ...p, clientIndustry: e.target.value }))} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Before Color</label>
                  <div className={styles.colorPicker}>
                    <input type="color" className={styles.colorInput} value={newProject.before} onChange={e => setNewProject(p => ({ ...p, before: e.target.value }))} />
                    <span>{newProject.before}</span>
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>After Color</label>
                  <div className={styles.colorPicker}>
                    <input type="color" className={styles.colorInput} value={newProject.after} onChange={e => setNewProject(p => ({ ...p, after: e.target.value }))} />
                    <span>{newProject.after}</span>
                  </div>
                </div>
                <div className={`${styles.field} ${styles.colSpan2}`}>
                  <label className={styles.label}>Project Description</label>
                  <textarea className={`${styles.input} ${styles.textarea}`} rows={3} placeholder="Describe the dyeing project..." value={newProject.description} onChange={e => setNewProject(p => ({ ...p, description: e.target.value }))} />
                </div>
              </div>
              <button className={styles.addBtn} onClick={handleAdd} id="admin-add-btn">
                ✓ Add Project to Portfolio
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Portfolio Grid */}
      <section className={styles.portfolioSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {projects.map(project => (
              <div
                key={project.id}
                className={styles.projectCard}
                onClick={() => setSelectedProject(project)}
                id={`project-${project.id}`}
              >
                {/* Before-After comparison */}
                <div className={styles.colorComparison}>
                  <div className={styles.colorBlock}>
                    <div className={styles.colorSwatch} style={{ background: project.before }} />
                    <span className={styles.colorLabel}>Before</span>
                  </div>
                  <div className={styles.arrowDivider}>
                    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#c8841e' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                  <div className={styles.colorBlock}>
                    <div className={styles.colorSwatch} style={{ background: project.after }} />
                    <span className={styles.colorLabel}>After</span>
                  </div>
                </div>

                <div className={styles.projectContent}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>
                  <div className={styles.projectMeta}>
                    <div className={styles.metaItem}><span>🧵</span><span>{project.yarnType}</span></div>
                    <div className={styles.metaItem}><span>🎨</span><span>{project.colorUsed}</span></div>
                    <div className={styles.metaItem}><span>📦</span><span>{project.quantity}</span></div>
                    <div className={styles.metaItem}><span>🏭</span><span>{project.clientIndustry}</span></div>
                  </div>
                  <div className={styles.projectDate}>{project.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedProject && (
        <div className={styles.modalOverlay} onClick={() => setSelectedProject(null)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setSelectedProject(null)}>✕</button>
            <div className={styles.modalComparison}>
              <div style={{ background: selectedProject.before, flex: 1, minHeight: '140px', borderRadius: '14px 0 0 14px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '0.8rem', color: 'rgba(0,0,0,0.5)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>Before</span>
                <span style={{ fontSize: '0.75rem', color: 'rgba(0,0,0,0.4)', fontFamily: 'monospace' }}>{selectedProject.before}</span>
              </div>
              <div className={styles.modalArrow}>→</div>
              <div style={{ background: selectedProject.after, flex: 1, minHeight: '140px', borderRadius: '0 14px 14px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>After</span>
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace' }}>{selectedProject.after}</span>
              </div>
            </div>
            <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
            <p className={styles.modalDesc}>{selectedProject.description}</p>
            <div className={styles.modalDetails}>
              {[
                { icon: '🧵', label: 'Yarn Type', value: selectedProject.yarnType },
                { icon: '🎨', label: 'Color Used', value: selectedProject.colorUsed },
                { icon: '📦', label: 'Quantity', value: selectedProject.quantity },
                { icon: '🏭', label: 'Client Industry', value: selectedProject.clientIndustry },
              ].map(d => (
                <div key={d.label} className={styles.modalDetail}>
                  <span className={styles.modalDetailLabel}>{d.icon} {d.label}</span>
                  <span className={styles.modalDetailValue}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
