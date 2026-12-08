import React from 'react';
import { createPath, Link, useNavigate } from 'react-router-dom';
import { customerBack } from '@/lib/customerBackNavigation';

export default function CustomerBackLink({ to, ...props }) {
  const navigate = useNavigate();
  return <Link {...props} to={to} onClick={event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    customerBack(navigate, typeof to === 'string' ? to : createPath(to), true);
  }} />;
}
