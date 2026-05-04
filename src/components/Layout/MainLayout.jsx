import { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'DM Sans', sans-serif; background: #f5f7fb; color: #111827; }
  button, input { font: inherit; }
  button { border: 0; cursor: pointer; }
  a { text-decoration: none; }

  .app-shell {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    display: flex;
    background: #f5f7fb;
  }

  .sidebar {
    width: 292px;
    min-width: 292px;
    height: 100vh;
    overflow-y: auto;
    overflow-x: hidden;
    background: linear-gradient(180deg, #0f172a 0%, #111827 58%, #0b1120 100%);
    border-right: 1px solid rgba(255,255,255,0.08);
    transition: width 0.25s ease, min-width 0.25s ease;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .sidebar::-webkit-scrollbar,
  .content-area::-webkit-scrollbar {
    display: none;
  }

  .sidebar.collapsed {
    width: 82px;
    min-width: 82px;
  }

  .sidebar-logo {
    height: 76px;
    padding: 18px 20px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }

  .logo-svg {
    width: 130px;
    height: 40px;
    flex-shrink: 0;
  }

  .sidebar.collapsed .logo-word,
  .sidebar.collapsed .logo-tagline {
    display: none;
  }

  .sidebar.collapsed .logo-svg {
    width: 40px;
  }

  .nav-group {
    padding: 18px 14px 6px;
  }

  .nav-group-label {
    padding: 0 12px 8px;
    font-family: 'Nunito', sans-serif;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #7c8da6;
    text-transform: uppercase;
  }

  .sidebar.collapsed .nav-group-label {
    opacity: 0;
    height: 10px;
    overflow: hidden;
  }

  .nav-item,
  .sub-item {
    width: 100%;
    display: flex;
    align-items: center;
    border-radius: 10px;
    color: #a8b3c5;
    background: transparent;
    transition: background 0.16s ease, color 0.16s ease, transform 0.16s ease;
  }

  .nav-item {
    min-height: 43px;
    padding: 10px 12px;
    gap: 12px;
    margin: 2px 0;
    font-size: 14px;
    font-weight: 650;
  }

  .nav-item:hover,
  .sub-item:hover {
    background: rgba(255,255,255,0.06);
    color: white;
  }

  .nav-item.active {
    background: rgba(37, 99, 235, 0.22);
    color: white;
    box-shadow: inset 3px 0 0 #60a5fa;
  }

  .nav-item-icon {
    width: 20px;
    height: 20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .nav-item-label {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    text-align: left;
  }

  .nav-item-arrow {
    width: 16px;
    height: 16px;
    color: #64748b;
    transition: transform 0.18s ease;
    flex-shrink: 0;
  }

  .nav-item-arrow.open {
    transform: rotate(90deg);
    color: #bfdbfe;
  }

  .sidebar.collapsed .nav-item {
    justify-content: center;
    padding-inline: 0;
  }

  .sidebar.collapsed .nav-item-label,
  .sidebar.collapsed .nav-item-arrow,
  .sidebar.collapsed .sub-menu {
    display: none;
  }

  .sub-menu {
    margin: 2px 0 7px 32px;
    border-left: 1px solid rgba(148,163,184,0.22);
    overflow: hidden;
    transition: max-height 0.22s ease, opacity 0.18s ease;
  }

  .sub-menu.open {
    max-height: 260px;
    opacity: 1;
  }

  .sub-menu.closed {
    max-height: 0;
    opacity: 0;
  }

  .sub-item {
    min-height: 36px;
    padding: 8px 10px 8px 14px;
    gap: 9px;
    margin: 2px 0 2px 8px;
    font-size: 13px;
    font-weight: 600;
  }

  .sub-item.active {
    color: white;
    background: rgba(37, 99, 235, 0.2);
  }

  .sub-dot {
    width: 6px;
    height: 6px;
    border-radius: 99px;
    background: currentColor;
    opacity: 0.65;
    flex-shrink: 0;
  }

  .main-wrapper {
    flex: 1;
    min-width: 0;
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .header {
    min-height: 72px;
    padding: 0 24px;
    display: flex;
    align-items: center;
    gap: 14px;
    background: rgba(255,255,255,0.92);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid #e5e7eb;
    flex-shrink: 0;
    z-index: 10;
  }

  .header-hamburger,
  .icon-btn {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #475569;
    background: #f8fafc;
    border: 1px solid #eef2f7;
    transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
  }

  .header-hamburger:hover,
  .icon-btn:hover {
    background: #eef4ff;
    color: #2563eb;
    transform: translateY(-1px);
  }

  .header-search {
    flex: 1;
    max-width: 430px;
    height: 42px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 13px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background: #f8fafc;
    color: #94a3b8;
  }

  .header-search input {
    width: 100%;
    border: 0;
    outline: 0;
    background: transparent;
    color: #334155;
    font-size: 14px;
  }

  .header-spacer {
    flex: 1;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    position: relative;
  }

  .notif-badge {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 8px;
    height: 8px;
    border-radius: 99px;
    background: #ef4444;
    border: 2px solid white;
  }

  .popover {
    position: absolute;
    top: 48px;
    right: 0;
    width: 280px;
    padding: 10px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background: white;
    box-shadow: 0 18px 45px rgba(15, 23, 42, 0.14);
    z-index: 50;
  }

  .notice {
    display: block;
    padding: 10px;
    border-radius: 10px;
    background: #f8fafc;
    margin-bottom: 8px;
    text-align: left;
  }

  .notice:last-child {
    margin-bottom: 0;
  }

  .notice strong {
    display: block;
    font-size: 13px;
    color: #0f172a;
  }

  .notice span {
    display: block;
    font-size: 12px;
    color: #64748b;
    margin-top: 3px;
  }

  .header-user {
    position: relative;
    min-width: 178px;
    min-height: 44px;
    padding: 5px 9px;
    border-radius: 14px;
    background: #f8fafc;
    border: 1px solid #eef2f7;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .user-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #1e293b, #2563eb);
    color: white;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    flex-shrink: 0;
  }

  .user-info {
    min-width: 0;
    flex: 1;
    text-align: left;
  }

  .user-name {
    display: block;
    color: #172033;
    font-size: 13px;
    font-weight: 700;
  }

  .user-role {
    display: block;
    color: #64748b;
    font-size: 12px;
    margin-top: 1px;
  }

  .content-area {
    flex: 1;
    overflow-y: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    display: flex;
    flex-direction: column;
  }

  .page-topbar {
    min-height: 72px;
    padding: 16px 28px;
    background: white;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    flex-shrink: 0;
  }

  .page-title {
    font-family: 'Nunito', sans-serif;
    font-size: 24px;
    font-weight: 850;
    color: #0f172a;
  }

  .breadcrumb {
    display: flex;
    align-items: center;
    gap: 7px;
    color: #64748b;
    font-size: 13px;
    white-space: nowrap;
  }

  .breadcrumb-link {
    color: #2563eb;
    font-weight: 700;
    background: transparent;
  }

  .page-body {
    flex: 1;
    padding: 28px;
  }

  .footer {
    min-height: 56px;
    background: white;
    border-top: 1px solid #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    padding: 0 28px;
    color: #64748b;
    font-size: 12px;
    flex-shrink: 0;
  }

  .footer a {
    color: #2563eb;
    text-decoration: none;
    font-weight: 700;
  }

  @media (max-width: 980px) {
    .sidebar {
      position: fixed;
      left: 0;
      top: 0;
      transform: translateX(-100%);
      box-shadow: 20px 0 60px rgba(15,23,42,0.24);
    }

    .sidebar:not(.collapsed) {
      transform: translateX(0);
    }

    .sidebar.collapsed {
      width: 292px;
      min-width: 292px;
    }

    .header-user {
      min-width: 44px;
    }

    .user-info {
      display: none;
    }

    .footer {
      align-items: flex-start;
      flex-direction: column;
      justify-content: center;
      padding-block: 10px;
    }
  }

  @media (max-width: 640px) {
    .header {
      padding: 0 14px;
      gap: 9px;
    }

    .header-actions {
      display: none;
    }

    .page-topbar {
      align-items: flex-start;
      flex-direction: column;
      padding: 16px;
    }

    .page-title {
      font-size: 21px;
    }

    .page-body {
      padding: 16px;
    }
  }
`;

const Icon = ({ d, size = 19 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {Array.isArray(d) ? (
      d.map((p, i) => <path key={i} d={p} />)
    ) : (
      <path d={d} />
    )}
  </svg>
);

const icons = {
  dashboard: (
    <Icon d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
  ),
  bureau: (
    <Icon
      d={[
        "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
        "M14 2v6h6",
        "M16 13H8",
        "M16 17H8",
      ]}
    />
  ),
  bank: (
    <Icon
      d={[
        "M3 10h18",
        "M5 10V8l7-5 7 5v2",
        "M6 10v9",
        "M10 10v9",
        "M14 10v9",
        "M18 10v9",
        "M4 21h16",
      ]}
    />
  ),
  lead: (
    <Icon
      d={[
        "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2",
        "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
      ]}
    />
  ),
  task: (
    <Icon
      d={[
        "M9 11l3 3L22 4",
        "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
      ]}
    />
  ),
  users: (
    <Icon
      d={[
        "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2",
        "M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
      ]}
    />
  ),
  legal: (
    <Icon
      d={["M12 3v18", "M5 8h14", "M7 8l-4 7h8L7 8z", "M17 8l-4 7h8l-4-7z"]}
    />
  ),
  tech: (
    <Icon d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" />
  ),
  collection: (
    <Icon
      d={[
        "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",
        "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",
      ]}
    />
  ),
  lender: (
    <Icon d={["M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z", "M12 8v4l3 3"]} />
  ),
  product: (
    <Icon d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
  ),
  menu: <Icon d={["M3 12h18", "M3 6h18", "M3 18h18"]} size={21} />,
  search: (
    <Icon
      d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
      size={16}
    />
  ),
  bell: (
    <Icon d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
  ),
  expand: (
    <Icon
      d={[
        "M8 3H5a2 2 0 0 0-2 2v3",
        "M16 3h3a2 2 0 0 1 2 2v3",
        "M16 21h3a2 2 0 0 0 2-2v-3",
        "M8 21H5a2 2 0 0 1-2-2v-3",
      ]}
    />
  ),
  arrow: <Icon d="M9 18l6-6-6-6" size={16} />,
};

const navData = [
  {
    section: "Navigation",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        path: "/dashboard",
        icon: icons.dashboard,
      },
    ],
  },
  {
    section: "Sales",
    items: [
      {
        id: "bureau",
        label: "Bureau Check",
        path: "/bureau-check",
        icon: icons.bureau,
      },
      {
        id: "bank",
        label: "Bank Analyzer",
        path: "/bank-analyzer",
        icon: icons.bank,
      },
      {
        id: "lead",
        label: "Lead",

        icon: icons.lead,
        children: [
          { id: "create-lead", label: "Create Lead", path: "/lead/create" },
          { id: "view-lead", label: "View Lead", path: "/lead/view" },
        ],
      },
      {
        id: "task",
        label: "Task",

        icon: icons.task,
        children: [{ id: "my-task", label: "My Task", path: "/task/my-task" }],
      },
    ],
  },
  {
    section: "User Management",
    items: [
      {
        id: "partner",
        label: "Partner",

        icon: icons.users,
        children: [
          {
            id: "partner-add",
            label: "Create Partner",
            path: "/partner/create",
          },
          { id: "partner-view", label: "View Partner", path: "/partner/view" },
        ],
      },
      {
        id: "employee",
        label: "Employee",

        icon: icons.users,
        children: [
          {
            id: "employee-add",
            label: "Create Employee",
            path: "/employee/create",
          },
          {
            id: "employee-view",
            label: "View Employee",
            path: "/employee/view",
          },
        ],
      },
      {
        id: "legal",
        label: "Legal Vendor",

        icon: icons.legal,
        children: [
          {
            id: "legal-add",
            label: "Create Vendor",
            path: "/legal-vendor/create",
          },
          {
            id: "legal-view",
            label: "View Vendor",
            path: "/legal-vendor/view",
          },
        ],
      },
      {
        id: "technical",
        label: "Technical Vendor",

        icon: icons.tech,
        children: [
          {
            id: "technical-add",
            label: "Create Vendor",
            path: "/technical-vendor/create",
          },
          {
            id: "technical-view",
            label: "View Vendor",
            path: "/technical-vendor/view",
          },
        ],
      },
      {
        id: "collection",
        label: "Collection Vendor",

        icon: icons.collection,
        children: [
          {
            id: "collection-add",
            label: "Create Vendor",
            path: "/collection-vendor/create",
          },
          {
            id: "collection-view",
            label: "View Vendor",
            path: "/collection-vendor/view",
          },
        ],
      },
      {
        id: "lender",
        label: "Lender",

        icon: icons.lender,
        children: [
          { id: "lender-add", label: "Create Lender", path: "/lender/create" },
          { id: "lender-view", label: "View Lender", path: "/lender/view" },
        ],
      },
    ],
  },
  {
    section: "Product Management",
    items: [
      {
        id: "products",
        label: "Products",

        icon: icons.product,
        children: [
          {
            id: "view-product",
            label: "View Products",
            path: "/products/view",
          },
        ],
      },
      {
        id: "lap-document-rule",
        label: "LAP Document Rule",

        icon: icons.bureau,
        children: [
          { id: "document-add", label: "Add", path: "/lap-document-rule/add" },
          {
            id: "document-view",
            label: "View Rule",
            path: "/lap-document-rule/view",
          },
        ],
      },
      {
        id: "cam-configuration",
        label: "CAM Configuration",

        icon: icons.tech,
        children: [
          { id: "add-cam", label: "Add", path: "/cam-configuration/add" },
          {
            id: "view-cam",
            label: "View Rule",
            path: "/cam-configuration/view",
          },
        ],
      },
    ],
  },
];

const CapsafeLogo = () => (
  <svg
    viewBox="0 0 150 44"
    className="logo-svg"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22 8 A14 14 0 1 0 22 36"
      stroke="#ef4444"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <text
      className="logo-word"
      x="32"
      y="29"
      fontFamily="Nunito, sans-serif"
      fontWeight="800"
      fontSize="23"
      fill="#e2e8f0"
    >
      ap
    </text>
    <text
      className="logo-word"
      x="62"
      y="29"
      fontFamily="Nunito, sans-serif"
      fontWeight="800"
      fontSize="23"
      fill="#60a5fa"
    >
      safe
    </text>
    <text
      className="logo-tagline"
      x="33"
      y="40"
      fontFamily="DM Sans, sans-serif"
      fontWeight="500"
      fontSize="7.5"
      fill="#94a3b8"
      letterSpacing="0.6"
    >
      secure. smart. property.
    </text>
  </svg>
);

function getAllNavItems() {
  const items = [];

  navData.forEach((group) => {
    group.items.forEach((item) => {
      items.push({ ...item, section: group.section });

      item.children?.forEach((child) => {
        items.push({
          ...child,
          section: group.section,
          parentId: item.id,
          parentLabel: item.label,
        });
      });
    });
  });

  return items;
}

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const allItems = useMemo(() => getAllNavItems(), []);
  const currentItem =
    allItems.find((item) => item.path === location.pathname) ||
    allItems.find(
      (item) => location.pathname.startsWith(item.path) && item.path !== "/",
    );

  const [collapsed, setCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState({ lead: true });
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    const activeChild = allItems.find(
      (item) => item.path === location.pathname && item.parentId,
    );

    if (activeChild?.parentId) {
      setExpandedItems((prev) => ({
        ...prev,
        [activeChild.parentId]: true,
      }));
    }
  }, [location.pathname, allItems]);

  const toggleExpand = (id) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleParentClick = (item) => {
    navigate(item.path);
    toggleExpand(item.id);
  };

  const handleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const pageTitle = currentItem?.label || "Dashboard";
  const parentTitle =
    currentItem?.parentLabel || currentItem?.section || "Dashboard";
  const searchValue = searchTerm.trim().toLowerCase();

  return (
    <>
      <style>{styles}</style>

      <div className="app-shell">
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
          <div className="sidebar-logo">
            <CapsafeLogo />
          </div>

          {navData.map((group) => (
            <div className="nav-group" key={group.section}>
              <div className="nav-group-label">{group.section}</div>

              {group.items
                .filter((item) => {
                  if (!searchValue) return true;

                  const itemMatch = item.label
                    .toLowerCase()
                    .includes(searchValue);
                  const childMatch = item.children?.some((child) =>
                    child.label.toLowerCase().includes(searchValue),
                  );

                  return itemMatch || childMatch;
                })
                .map((item) => {
                  const isParentActive =
                    item.path === location.pathname ||
                    item.children?.some(
                      (child) => child.path === location.pathname,
                    );

                  if (item.children) {
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          className={`nav-item ${isParentActive ? "active" : ""}`}
                          onClick={() => handleParentClick(item)}
                          title={item.label}
                        >
                          <span className="nav-item-icon">{item.icon}</span>
                          <span className="nav-item-label">{item.label}</span>
                          <span
                            className={`nav-item-arrow ${expandedItems[item.id] ? "open" : ""}`}
                          >
                            {icons.arrow}
                          </span>
                        </button>

                        <div
                          className={`sub-menu ${expandedItems[item.id] ? "open" : "closed"}`}
                        >
                          {item.children
                            .filter((child) => {
                              if (!searchValue) return true;
                              return child.label
                                .toLowerCase()
                                .includes(searchValue);
                            })
                            .map((child) => (
                              <NavLink
                                key={child.id}
                                to={child.path}
                                className={({ isActive }) =>
                                  `sub-item ${isActive ? "active" : ""}`
                                }
                              >
                                <span className="sub-dot" />
                                <span>{child.label}</span>
                              </NavLink>
                            ))}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      className={({ isActive }) =>
                        `nav-item ${isActive ? "active" : ""}`
                      }
                      title={item.label}
                    >
                      <span className="nav-item-icon">{item.icon}</span>
                      <span className="nav-item-label">{item.label}</span>
                    </NavLink>
                  );
                })}
            </div>
          ))}
        </aside>

        <div className="main-wrapper">
          <header className="header">
            <button
              type="button"
              className="header-hamburger"
              onClick={() => setCollapsed((value) => !value)}
              aria-label="Toggle sidebar"
            >
              {icons.menu}
            </button>

            <label className="header-search">
              {icons.search}
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                type="text"
                placeholder="Search screens..."
              />
            </label>

            <div className="header-spacer" />

            <div className="header-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowNotifications((value) => !value)}
                aria-label="Notifications"
              >
                {icons.bell}
                <span className="notif-badge" />
              </button>

              {showNotifications && (
                <div className="popover">
                  <span className="notice">
                    <strong>Lead assigned</strong>
                    <span>Create Lead is ready to open.</span>
                  </span>
                  <span className="notice">
                    <strong>Document rule</strong>
                    <span>
                      LAP rules can be managed from Product Management.
                    </span>
                  </span>
                </div>
              )}

              <button
                type="button"
                className="icon-btn"
                onClick={handleFullscreen}
                aria-label="Toggle fullscreen"
              >
                {icons.expand}
              </button>
            </div>

            <button
              type="button"
              className="header-user"
              onClick={() => setShowUserMenu((value) => !value)}
            >
              <span className="user-avatar">NM</span>
              <span className="user-info">
                <span className="user-name">Admin Name</span>
                <span className="user-role">Admin</span>
              </span>

              {showUserMenu && (
                <span className="popover">
                  <span className="notice">
                    <strong>Profile</strong>
                    <span>Signed in as admin.</span>
                  </span>
                  <span className="notice">
                    <strong>Role</strong>
                    <span>Admin access enabled.</span>
                  </span>
                </span>
              )}
            </button>
          </header>

          <main className="content-area">
            <div className="page-topbar">
              <h1 className="page-title">{pageTitle}</h1>

              <div className="breadcrumb">
                <button
                  type="button"
                  className="breadcrumb-link"
                  onClick={() => navigate("/dashboard")}
                >
                  Dashboard
                </button>
                <span>/</span>
                <span>{parentTitle}</span>
                <span>/</span>
                <strong>{pageTitle}</strong>
              </div>
            </div>

            <section className="page-body">
              <Outlet />
            </section>
          </main>

          <footer className="footer">
            <span>
              © 2026 The Lend System · <a href="#">thelendsystem.com</a>
            </span>
            <span>Designed &amp; Developed by The Lend System Pvt Ltd</span>
          </footer>
        </div>
      </div>
    </>
  );
}
