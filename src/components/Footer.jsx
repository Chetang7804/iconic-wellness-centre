import { Link } from 'react-router-dom';
import { Mail, Navigation, Phone } from 'lucide-react';
import { siteData } from '../data/siteData';

export const Footer = () => {
  return (
    <footer id="bottom" data-name="Footer" className="o_footer o_colored_level o_cc">
      <div
        id="footer"
        className="oe_structure oe_structure_solo text-break"
        style={{
          borderTop: '1px solid rgba(33, 37, 41, 0.15)',
          borderBottom: '1px solid rgba(33, 37, 41, 0.15)',
        }}
      >
        <section className="s_text_block pt40 pb16" data-name="Container">
          <div className="container">
            <div className="row">
              <div className="col-lg-2 pt24 pb24 o_colored_level">
                <h5>{siteData.footer.popularServicesTitle}</h5>
                <ul className="list-unstyled p-0 m-0 leading-relaxed">
                  {siteData.footer.popularServicesLinks.map((link) => (
                    <li key={link.label} className="mb-1">
                      {link.to === '#' ? (
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                          }}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.to}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-lg-5 pt24 pb24 o_colored_level">
                <h5>{siteData.footer.aboutTitle}</h5>
                <p>
                  {siteData.footer.aboutParagraph1}
                  <br />
                  <br />
                  {siteData.footer.aboutParagraph2}
                </p>
              </div>

              <div className="col-lg-4 offset-lg-1 pt24 pb24 o_colored_level">
                <h5>{siteData.footer.connectTitle}</h5>
                <ul className="list-unstyled p-0 m-0 leading-relaxed">
                  <li className="mb-2">
                    <br />
                  </li>
                  <li className="mb-2 flex items-center gap-2">
                    <Mail size={15} className="shrink-0" />
                    <a href={siteData.brand.emailHref}>{siteData.brand.email}</a>
                  </li>
                  <li className="mb-2 flex items-center gap-2">
                    <Phone size={15} className="shrink-0" />
                    <span>{siteData.brand.phone}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Navigation size={15} className="shrink-0 mt-1" />
                    <span>{siteData.brand.addressFooter}</span>
                  </li>
                </ul>
                <p>
                  <br />
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="o_footer_copyright o_colored_level o_cc" data-name="Copyright">
        <div className="container py-4">
          <div className="row gap-y-2 items-center">
            <div className="col-md text-center text-muted flex flex-col-reverse gap-2 md:text-left">
              <span className="o_footer_copyright_name me-2 small">
                Copyright &copy; <span>{siteData.brand.name}</span>
              </span>
            </div>
            <div className="col-md text-center small mt-auto mb-0 md:text-right">
              <div className="o_brand_promotion">
                Powered by{' '}
                <strong>
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href="http://www.odoo.com?utm_source=db&utm_medium=website"
                  >
                    Odoo
                  </a>
                </strong>{' '}
                - Create a{' '}
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="http://www.odoo.com/app/website?utm_source=db&utm_medium=website"
                >
                  free website
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
