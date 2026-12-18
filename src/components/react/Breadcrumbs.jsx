import { Fragment } from "react";

export default function Breadcrumbs({ items = [] }) {
  return (
    <aside className="breadcrumbs">
      <div className="container">
        <a href="/">Beranda</a>
        {items.map((item) => (
          <Fragment key={item.href}>
            <img src="/assets/svg/breadcrumb-next.svg" alt="Breadcrumb Next" />
            <a href={item.href}>{item.label}</a>
          </Fragment>
        ))}
      </div>
    </aside>
  );
}
