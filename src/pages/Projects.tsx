import React, { useEffect, useMemo, useState } from 'react';
import './Projects.css';
import { IconType } from 'react-icons';
import {
  FaBalanceScale,
  FaBatteryFull,
  FaBoxOpen,
  FaBrain,
  FaBuilding,
  FaCalendarAlt,
  FaCarSide,
  FaChartLine,
  FaCheckCircle,
  FaClipboardCheck,
  FaCog,
  FaCogs,
  FaCubes,
  FaExchangeAlt,
  FaExternalLinkAlt,
  FaEye,
  FaFire,
  FaGraduationCap,
  FaHelicopter,
  FaHourglassHalf,
  FaIndustry,
  FaLayerGroup,
  FaMicrochip,
  FaPlane,
  FaPrint,
  FaPuzzlePiece,
  FaRegClock,
  FaRobot,
  FaRocket,
  FaRoute,
  FaSatelliteDish,
  FaSearch,
  FaShieldAlt,
  FaSitemap,
  FaStar,
  FaSyncAlt,
  FaTruck,
  FaUsersCog,
  FaVial,
  FaWarehouse
} from 'react-icons/fa';
import { Project, ProjectStatus } from '../types';
import { getProjects } from '../queries/getProjects';
import { projectCategories } from '../staticData';

const ALL = 'All';

/** Icon + accent colour used for each category's section heading and title cards. */
const categoryMeta: Record<string, { icon: IconType; accent: string }> = {
  "Featured Projects": { icon: FaStar, accent: '#e50914' },
  "Coursework (ASU)": { icon: FaGraduationCap, accent: '#8c1d40' },
  "Mechanical Design & Product Development": { icon: FaCogs, accent: '#b45309' },
  "Digital Twin & Digital Manufacturing": { icon: FaCubes, accent: '#0e7490' },
  "Robotics & Automation": { icon: FaRobot, accent: '#be123c' },
  "Autonomous Systems": { icon: FaRoute, accent: '#4338ca' },
  "Systems Engineering": { icon: FaSitemap, accent: '#0f766e' },
  "Manufacturing & Process Engineering": { icon: FaIndustry, accent: '#a16207' },
  "Industrial Engineering & Optimization": { icon: FaChartLine, accent: '#15803d' },
  "Aerospace, Automotive & Propulsion": { icon: FaRocket, accent: '#c2410c' },
  "Additive Manufacturing, Materials & Quality": { icon: FaLayerGroup, accent: '#7e22ce' }
};

const fallbackMeta = { icon: FaCogs, accent: '#e50914' };

/** Icons for the generated title cards; set with a project's `icon` field. */
const cardIcons: Record<string, IconType> = {
  maze: FaPuzzlePiece,
  ml: FaBrain,
  vision: FaEye,
  robot: FaRobot,
  car: FaCarSide,
  gear: FaCog,
  plane: FaPlane,
  factory: FaIndustry,
  chip: FaMicrochip,
  warehouse: FaWarehouse,
  route: FaRoute,
  weld: FaFire,
  box: FaBoxOpen,
  lidar: FaSatelliteDish,
  drone: FaHelicopter,
  fleet: FaUsersCog,
  sitemap: FaSitemap,
  shield: FaShieldAlt,
  balance: FaBalanceScale,
  kaizen: FaSyncAlt,
  checklist: FaClipboardCheck,
  building: FaBuilding,
  flow: FaExchangeAlt,
  calendar: FaCalendarAlt,
  truck: FaTruck,
  rocket: FaRocket,
  battery: FaBatteryFull,
  print: FaPrint,
  vial: FaVial
};

const statusOrder: ProjectStatus[] = ['Completed', 'In Progress', 'Planned'];

const statusIcons: Record<ProjectStatus, IconType> = {
  'Completed': FaCheckCircle,
  'In Progress': FaHourglassHalf,
  'Planned': FaRegClock
};

const statusClass = (status: ProjectStatus) => `status-${status.toLowerCase().replace(/\s+/g, '-')}`;

const splitTech = (techUsed: string) =>
  techUsed.split(',').map(t => t.trim()).filter(Boolean);

const matchesQuery = (project: Project, query: string) => {
  if (!query) return true;
  const haystack = [project.title, project.description, project.techUsed, project.course || '', project.category]
    .join(' ')
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every(word => haystack.includes(word));
};

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const meta = categoryMeta[project.category] || fallbackMeta;
  const PosterIcon = (project.icon && cardIcons[project.icon]) || meta.icon;
  const StatusIcon = statusIcons[project.status];
  const showImage = project.image?.url && !imageFailed;

  return (
    <article
      className="project-card"
      style={{
        '--delay': `${Math.min(index, 8) * 0.06}s`,
        '--accent': meta.accent
      } as React.CSSProperties}
    >
      <div className="project-media">
        {showImage ? (
          <img
            src={project.image!.url}
            alt={project.title}
            className="project-image"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="project-poster" aria-hidden="true">
            <PosterIcon className="project-poster-icon" />
            <span className="project-poster-label">{project.category}</span>
          </div>
        )}
        <span className={`project-status ${statusClass(project.status)}`}>
          <StatusIcon aria-hidden="true" /> {project.status}
        </span>
      </div>

      <div className="project-details">
        {project.course && <span className="project-course">{project.course}</span>}
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tech-used" aria-label="Tools and technologies">
          {splitTech(project.techUsed).map(tech => (
            <li key={tech} className="tech-badge">{tech}</li>
          ))}
        </ul>
        {project.link && (
          <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
            View project <FaExternalLinkAlt aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>(ALL);
  const [activeStatus, setActiveStatus] = useState<ProjectStatus | typeof ALL>(ALL);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    getProjects().then(data => {
      if (!cancelled) setProjects(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Categories in the configured order, plus any category used in the data but missing from the list.
  const categories = useMemo(() => {
    if (!projects) return [];
    const used = new Set(projects.map(p => p.category));
    const ordered = projectCategories.filter(c => used.has(c));
    used.forEach(c => {
      if (!ordered.includes(c)) ordered.push(c);
    });
    return ordered;
  }, [projects]);

  const filtered = useMemo(() => {
    if (!projects) return [];
    return projects.filter(p =>
      (activeCategory === ALL || p.category === activeCategory) &&
      (activeStatus === ALL || p.status === activeStatus) &&
      matchesQuery(p, query)
    );
  }, [projects, activeCategory, activeStatus, query]);

  if (!projects) {
    return <div className="projects-loading">Loading...</div>;
  }

  const sections = categories
    .map(category => ({ category, items: filtered.filter(p => p.category === category) }))
    .filter(section => section.items.length > 0);

  const countByCategory = (category: string) => projects.filter(p => p.category === category).length;
  const countByStatus = (status: ProjectStatus) => projects.filter(p => p.status === status).length;

  const resetFilters = () => {
    setActiveCategory(ALL);
    setActiveStatus(ALL);
    setQuery('');
  };

  return (
    <div className="projects-container">
      <header className="projects-header">
        <h2 className="projects-title">Projects</h2>
        <p className="projects-subtitle">
          Robotics, autonomous systems, manufacturing and mechanical design work, from ASU coursework to
          industry and research projects.
        </p>
      </header>

      <div className="projects-toolbar">
        <div className="projects-search">
          <FaSearch aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by title, tool or skill (e.g. ROS 2, ANSYS, YOLO)"
            aria-label="Search projects"
          />
        </div>

        <div className="projects-filter-row" role="group" aria-label="Filter by status">
          <button
            type="button"
            className={`filter-chip ${activeStatus === ALL ? 'active' : ''}`}
            aria-pressed={activeStatus === ALL}
            onClick={() => setActiveStatus(ALL)}
          >
            All statuses <span className="chip-count">{projects.length}</span>
          </button>
          {statusOrder.filter(s => countByStatus(s) > 0).map(status => {
            const Icon = statusIcons[status];
            return (
              <button
                type="button"
                key={status}
                className={`filter-chip ${statusClass(status)} ${activeStatus === status ? 'active' : ''}`}
                aria-pressed={activeStatus === status}
                onClick={() => setActiveStatus(status)}
              >
                <Icon aria-hidden="true" /> {status} <span className="chip-count">{countByStatus(status)}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-filter-row" role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`filter-chip ${activeCategory === ALL ? 'active' : ''}`}
            aria-pressed={activeCategory === ALL}
            onClick={() => setActiveCategory(ALL)}
          >
            All categories
          </button>
          {categories.map(category => (
            <button
              type="button"
              key={category}
              className={`filter-chip ${activeCategory === category ? 'active' : ''}`}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category} <span className="chip-count">{countByCategory(category)}</span>
            </button>
          ))}
        </div>
      </div>

      {sections.length === 0 ? (
        <div className="projects-empty">
          <p>No projects match these filters.</p>
          <button type="button" className="filter-chip active" onClick={resetFilters}>
            Clear filters
          </button>
        </div>
      ) : (
        sections.map(({ category, items }) => {
          const meta = categoryMeta[category] || fallbackMeta;
          const SectionIcon = meta.icon;
          return (
            <section
              key={category}
              className="projects-section"
              style={{ '--accent': meta.accent } as React.CSSProperties}
            >
              <h3 className="projects-section-title">
                <SectionIcon aria-hidden="true" /> {category}
                <span className="projects-section-count">{items.length}</span>
              </h3>
              <div className="projects-grid">
                {items.map((project, index) => (
                  <ProjectCard key={project.title} project={project} index={index} />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
};

export default Projects;
