import { siteData } from '../data/siteData';

export const PrivacyPolicyPage = () => {
  return (
    <div id="wrap">
      <div className="oe_structure">
        <section
          className="s_title parallax s_parallax_is_fixed bg-black-50 pt24 pb24"
          data-vcss="001"
          data-name="Title"
        >
          <span className="s_parallax_bg_wrap">
            <span
              className="s_parallax_bg oe_img_bg"
              style={{
                backgroundImage: `url('${siteData.privacy.bannerImage}')`,
                backgroundPosition: '50% 0',
              }}
            />
          </span>
          <div className="o_we_bg_filter bg-black-50" />
          <div className="container">
            <h1>{siteData.privacy.heading}</h1>
          </div>
        </section>
      </div>
      <div className="oe_structure" />
    </div>
  );
};
