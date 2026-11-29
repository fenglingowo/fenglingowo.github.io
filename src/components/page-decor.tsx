// 日间页面的贴纸装饰：爱心、星星与小圆点，纯装饰不参与阅读
export function PageDecor() {
  return (
    <div className="page-decor" aria-hidden>
      <svg className="deco deco--heart-a" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 20.4S4.6 15.8 4.6 10.6A4.1 4.1 0 0 1 12 7.9a4.1 4.1 0 0 1 7.4 2.7c0 5.2-7.4 9.8-7.4 9.8Z" />
      </svg>
      <svg className="deco deco--star-a" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.6l1.9 6.4 6.5 1.9-6.5 1.9-1.9 6.4-1.9-6.4L3.6 10.9l6.5-1.9L12 2.6Z" />
      </svg>
      <svg className="deco deco--heart-b" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 20.4S4.6 15.8 4.6 10.6A4.1 4.1 0 0 1 12 7.9a4.1 4.1 0 0 1 7.4 2.7c0 5.2-7.4 9.8-7.4 9.8Z" />
      </svg>
      <span className="deco deco--dot-a" />
    </div>
  );
}
