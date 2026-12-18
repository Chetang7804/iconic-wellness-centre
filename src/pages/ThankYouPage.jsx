import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { siteData } from '../data/siteData';

export const ThankYouPage = () => {
  return (
    <div id="wrap" className="oe_structure oe_empty">
      <section className="s_text_block pt80 pb80" data-name="Thank You Section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-circle bg-emerald-600 text-white">
                <Send size={28} />
              </div>
              <h1 className="font-bold">{siteData.thankYou.heading}</h1>
              <p className="lead">
                {siteData.thankYou.line1} <br />
                {siteData.thankYou.line2}
              </p>
              <Link to="/" className="underline">
                {siteData.thankYou.linkLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
