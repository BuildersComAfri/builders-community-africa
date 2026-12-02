const button = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
if (button && nav) {
  document.documentElement.classList.add('js');
  const small = window.matchMedia('(max-width: 650px)');
  const open = () => button.getAttribute('aria-expanded') === 'true';
  const setMenu = (visible) => {
    button.setAttribute('aria-expanded', String(visible));
    button.setAttribute('aria-label', visible ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', visible);
  };
  button.addEventListener('click', () => setMenu(!open()));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a') && small.matches && open()) {
      setMenu(false);
      const target = event.target.closest('a').getAttribute('href');
      if (target?.startsWith('#')) {
        const section = document.getElementById(target.slice(1));
        if (section) {
          const heading = section.querySelector('h1, h2');
          if (heading) {
            event.preventDefault();
            heading.setAttribute('tabindex', '-1');
            if (location.hash !== target) history.pushState(null, '', target);
            heading.focus({preventScroll: true});
            section.scrollIntoView();
          }
        }
      }
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && small.matches && open()) {
      setMenu(false);
      button.focus();
    }
  });
  small.addEventListener('change', () => setMenu(false));
}
