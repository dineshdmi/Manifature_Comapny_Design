import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60 pb-12 pt-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-8 flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-sm bg-primary font-display text-xl font-black text-primary-foreground">
                N
              </div>
              <span className="font-display text-xl font-black uppercase tracking-tighter">
                Norden<span className="text-primary">.</span>Forgeworks
              </span>
            </div>
            <p className="max-w-sm leading-relaxed text-muted-foreground">
              Waalhaven Oostzijde 22
              <br />
              3087 BM Rotterdam · The Netherlands
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <div>Tel · +31 10 400 8820</div>
              <div>Mail · hello@nordenforgeworks.eu</div>
              <div className="mt-4 font-display font-bold text-foreground">Facility Hours</div>
              <div>Mon – Fri · 07:00 – 19:00 CET</div>
            </div>
          </div>

          <div>
            <h5 className="mono-tag mb-6">Navigate</h5>
            <ul className="space-y-3 text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary">About</Link></li>
              <li><Link to="/capabilities" className="hover:text-primary">Capabilities</Link></li>
              <li><Link to="/industries" className="hover:text-primary">Industries</Link></li>
              <li><Link to="/quality" className="hover:text-primary">Quality</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="mono-tag mb-6">Certifications</h5>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>IATF 16949 : 2016</li>
              <li>ISO 9001 : 2015</li>
              <li>ISO 14001 : 2015</li>
              <li>ISO 45001 : 2018</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <div className="mono-tag text-muted-foreground">
            © 2026 Norden Forgeworks B.V. — Fictional demo brand.
          </div>
          <div className="flex gap-8">
            <a href="#" className="mono-tag text-muted-foreground hover:text-primary">Privacy</a>
            <a href="#" className="mono-tag text-muted-foreground hover:text-primary">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
