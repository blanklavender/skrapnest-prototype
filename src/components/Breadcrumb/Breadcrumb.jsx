import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import './Breadcrumb.css';

const Breadcrumb = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [breadcrumbTrail, setBreadcrumbTrail] = useState([]);
  const [detailsPath, setDetailsPath] = useState(`/vendor/${params.vendorid}`);

  const breadcrumbItems = [
    { path: '/select', label: 'Scrap' },
    { path: '/scrap', label: 'Vendors' },
    { path: detailsPath, label: 'Details' },
    { path: `/vendor/${params.vendorid}/place-order`, label: 'Place Order' },
    { path: `/vendor/${params.vendorid}/place-order/summary`, label: 'Summary' },
  ];

  useEffect(() => {
    const currentPath = location.pathname;
    const trail = [];
    for (let i = 0; i < breadcrumbItems.length; i++) {
      const item = breadcrumbItems[i];
      if (currentPath === item.path) {
        trail.push(
          <span key={item.path} className="active">
            {item.label}
          </span>
        );
        break;
      } else {
        trail.push(
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="link-button"
          >
            {item.label}
          </button>
        );
        trail.push(<span key={`separator${item.path}`} className="separator">{'>'}</span>);
      } 
    }
    setBreadcrumbTrail(trail);
  }, [location.pathname, navigate, params.id, detailsPath]);

  return <div className="breadcrumb">{breadcrumbTrail}</div>;
};

export default Breadcrumb;
