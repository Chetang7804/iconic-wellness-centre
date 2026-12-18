import { Link } from 'react-router-dom';
import { siteData } from '../data/siteData';

export const HomePage = () => {
  const { hero, visitUs, masonry, pricelist, featuresWall, imageFrame, cta } = siteData.home;

  return (
    <div id="wrap" className="oe_structure">
      {/* 1. Intro Pill Hero Section */}
      <section className="s_intro_pill pt40 pb40 o_colored_level" data-name="Intro Pill">
        <div className="container-fluid">
          <div className="row o_grid_mode">
            <div
              className="o_grid_item oe_img_bg o_grid_item_image g-col-lg-3 g-height-9 col-lg-3 order-lg-0 o_colored_level"
              style={{
                order: 2,
                zIndex: 1,
                gridArea: '1 / 2 / 10 / 5',
                '--grid-item-padding-y': '0px',
                '--grid-item-padding-x': '0px',
              }}
            >
              <img
                className="img-fluid mx-auto"
                data-shape="html_builder/geometric_round/geo_round_pill"
                src={hero.pillImage1}
                alt=""
              />
            </div>

            <div
              className="o_grid_item g-col-lg-4 col-lg-4 order-lg-0 o_colored_level g-height-17"
              style={{
                order: 1,
                zIndex: 3,
                gridArea: '1 / 5 / 18 / 9',
                '--grid-item-padding-y': '120px',
                '--grid-item-padding-x': '15px',
              }}
            >
              <h1 className="display-3 text-center">{hero.title}</h1>
              <p>
                <br />
              </p>
              <p className="text-center">
                <Link className="btn btn-lg btn-primary" to={hero.ctaTo}>
                  {hero.ctaLabel}
                </Link>
              </p>
            </div>

            <div
              className="o_grid_item o_grid_item_image g-col-lg-3 g-height-10 d-none d-lg-block col-lg-3 order-lg-0 o_colored_level"
              style={{
                order: 3,
                zIndex: 2,
                gridArea: '2 / 9 / 12 / 12',
                '--grid-item-padding-y': '0px',
                '--grid-item-padding-x': '0px',
              }}
            >
              <img
                className="img-fluid mx-auto"
                data-shape="html_builder/geometric_round/geo_round_pill"
                src={hero.pillImage2}
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visit Us / Map Section */}
      <section className="s_hours_and_place o_cc o_cc1 pt80 pb80 o_colored_level" data-name="Hours and Place">
        <div className="container">
          <h2>{visitUs.heading}</h2>
          <p>
            <br />
          </p>
          <div className="row">
            <div className="o_colored_level col-lg-12">
              <section
                className="s_map rounded-5 pt256 pb0"
                data-name="Map"
              >
                <div className="map_container">
                  <iframe
                    className="s_map_embedded"
                    src={siteData.brand.mapEmbedHome}
                    width="100%"
                    height="100%"
                    title="Iconic Spa & Wellness Centre Map"
                    aria-label="Map"
                    loading="lazy"
                  />
                  <div className="s_map_color_filter" />
                </div>
                <div className="description">{siteData.brand.addressShort}</div>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Masonry Block Section */}
      <section className="s_masonry_block pt48 pb48 o_colored_level" data-vcss="001">
        <div className="container">
          <div className="row o_grid_mode" style={{ gap: '16px' }}>
            <div
              className="o_grid_item o_cc o_cc3 g-height-3 g-col-lg-3 col-lg-3 justify-start order-lg-0 rounded-3 o_colored_level"
              data-name="Block"
              style={{
                order: 1,
                zIndex: 1,
                '--grid-item-padding-y': '20px',
                '--grid-item-padding-x': '20px',
                gridArea: '1 / 1 / 4 / 4',
              }}
            >
              <h2 className="h3-fs">{masonry.card1.heading}</h2>
              <p>{masonry.card1.text}</p>
            </div>

            <div
              className="o_grid_item o_cc o_cc2 g-height-3 g-col-lg-3 col-lg-3 justify-start order-lg-0 rounded-3 o_colored_level"
              data-name="Block"
              style={{
                order: 2,
                zIndex: 2,
                '--grid-item-padding-y': '20px',
                '--grid-item-padding-x': '20px',
                gridArea: '1 / 4 / 4 / 7',
              }}
            >
              <h2 className="h3-fs">{masonry.card2.heading}</h2>
              <p>{masonry.card2.text}</p>
            </div>

            <div
              className="o_grid_item o_grid_item_image g-height-7 g-col-lg-6 col-lg-6 rounded-3 text-center order-lg-0 o_colored_level"
              data-name="Block"
              style={{
                order: 0,
                zIndex: 3,
                gridArea: '1 / 7 / 8 / 13',
              }}
            >
              <img
                src={masonry.image1}
                className="img img-fluid mx-auto rounded"
                alt=""
                loading="lazy"
              />
            </div>

            <div
              className="o_grid_item o_grid_item_image g-height-7 g-col-lg-6 col-lg-6 rounded-3 text-center order-lg-0 o_colored_level"
              data-name="Block"
              style={{
                order: 3,
                zIndex: 4,
                gridArea: '4 / 1 / 11 / 7',
              }}
            >
              <img
                src={masonry.image2}
                className="img img-fluid mx-auto rounded"
                alt=""
                loading="lazy"
              />
            </div>

            <div
              className="o_grid_item o_cc o_cc2 g-height-3 g-col-lg-3 col-lg-3 justify-center text-center order-lg-0 rounded-3 o_colored_level"
              data-name="Block"
              style={{
                order: 4,
                zIndex: 5,
                '--grid-item-padding-y': '20px',
                '--grid-item-padding-x': '20px',
                gridArea: '8 / 7 / 11 / 10',
              }}
            >
              <p>{masonry.card3.text}</p>
            </div>

            <div
              className="o_grid_item o_cc o_cc4 g-height-3 g-col-lg-3 col-lg-3 justify-center text-center order-lg-0 rounded-3 o_colored_level"
              data-name="Block"
              style={{
                order: 5,
                zIndex: 6,
                '--grid-item-padding-y': '20px',
                '--grid-item-padding-x': '20px',
                gridArea: '8 / 10 / 11 / 13',
              }}
            >
              <p>{masonry.card4.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Pricelist Boxed Section */}
      <section
        className="s_pricelist_boxed o_colored_level parallax s_parallax_is_fixed pt0 pb0"
        data-name="Pricelist Boxed"
      >
        <span className="s_parallax_bg_wrap">
          <span
            className="s_parallax_bg oe_img_bg o_bg_img_center o_bg_img_origin_border_box"
            style={{ backgroundImage: `url("${pricelist.bgImage}")` }}
          />
        </span>
        <div
          className="o_we_shape o_html_builder_Bold_14 o_shape_show_mobile"
          style={{ backgroundImage: `url("${pricelist.shapeImage}")` }}
        />
        <div className="container">
          <div className="row">
            <div
              className="rounded px-4 md:px-12 pt48 pb48 o_cc o_cc2 col-lg-5 border o_colored_level"
              data-name="Menu"
              style={{
                borderWidth: '16px',
                borderStyle: 'solid',
                borderColor: 'rgb(255, 255, 255)',
              }}
            >
              <div className="row">
                <div className="col-lg-12 o_colored_level" data-name="Menu Heading">
                  <h2 className="text-center">{pricelist.heading}</h2>
                  <p className="lead text-center">{pricelist.subtitle}</p>
                </div>

                {pricelist.sections.map((section, sIdx) => (
                  <div
                    key={section.title}
                    className="s_pricelist_boxed_section col-lg-12 pt48 o_colored_level"
                    data-name="Menu Section"
                  >
                    <h3>{section.title}</h3>
                    <ul className="list-unstyled p-0 m-0">
                      {section.items.map((item) => (
                        <li
                          key={item.name}
                          className="s_pricelist_boxed_item mt-6"
                          data-name="Menu Item"
                        >
                          <p className="s_pricelist_boxed_item_title flex items-baseline font-bold mb-2">
                            <span className="s_pricelist_boxed_item_name">{item.name}</span>
                            {item.layout === 'line' ? (
                              <>
                                <span className="s_pricelist_boxed_item_line flex-grow" />
                                <span>{item.price}</span>
                              </>
                            ) : (
                              <span className="s_pricelist_boxed_item_price ms-auto ps-3">
                                {item.price}
                              </span>
                            )}
                          </p>
                          <p
                            className={
                              item.mutedDescription
                                ? 's_pricelist_boxed_item_description block mt-2 pr-12 text-muted o_small-fs'
                                : ''
                            }
                          >
                            {item.description}
                          </p>
                        </li>
                      ))}
                      {sIdx === pricelist.sections.length - 1 && (
                        <li className="s_pricelist_boxed_item mt-6" data-name="Menu Item">
                          <p className="s_pricelist_boxed_item_title flex items-baseline font-bold">
                            <span className="s_pricelist_boxed_item_name">
                              <br />
                            </span>
                            <span className="s_pricelist_boxed_item_price ms-auto ps-3">
                              <br />
                            </span>
                          </p>
                          <p className="s_pricelist_boxed_item_description block mt-2 pr-12 text-muted o_small-fs">
                            <br />
                          </p>
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Features Wall Section */}
      <section className="s_features_wall pt56 pb56 o_colored_level" data-name="Features Wall">
        <div
          className="o_we_shape o_html_builder_Bold_14"
          style={{ backgroundImage: `url("${featuresWall.shapeImage}")` }}
        />
        <div className="container">
          <div className="row o_grid_mode">
            <div
              className="o_grid_item g-height-21 g-col-lg-5 col-lg-5 o_colored_level"
              style={{
                zIndex: 1,
                gridArea: '1 / 1 / 22 / 6',
                '--grid-item-padding-y': '0px',
                '--grid-item-padding-x': '16px',
              }}
            >
              <h2>{featuresWall.heading}</h2>
              <p className="lead">{featuresWall.lead}</p>
            </div>

            {/* Item 1: Natural Essential Oils */}
            <div
              className="o_grid_item o_grid_item_image g-height-6 g-col-lg-3 col-lg-3 o_colored_level"
              style={{
                zIndex: 2,
                gridArea: '1 / 7 / 7 / 10',
                '--grid-item-padding-y': '0px',
                '--grid-item-padding-x': '16px',
              }}
            >
              <img
                className="img img-fluid rounded-circle"
                src={featuresWall.items[0].image}
                alt=""
                loading="lazy"
              />
            </div>
            <div
              className="o_grid_item g-height-4 g-col-lg-3 col-lg-3"
              style={{
                zIndex: 3,
                gridArea: '7 / 7 / 11 / 10',
                '--grid-item-padding-y': '16px',
                '--grid-item-padding-x': '16px',
              }}
            >
              <h3 className="h5-fs">{featuresWall.items[0].title}&nbsp;</h3>
              <p>&nbsp;{featuresWall.items[0].description}</p>
            </div>

            {/* Item 2: Premium Spa Collection */}
            <div
              className="o_grid_item o_grid_item_image g-height-6 g-col-lg-3 col-lg-3 o_colored_level"
              style={{
                zIndex: 4,
                gridArea: '12 / 7 / 18 / 10',
                '--grid-item-padding-y': '0px',
                '--grid-item-padding-x': '16px',
              }}
            >
              <img
                className="img img-fluid rounded-circle"
                src={featuresWall.items[1].image}
                alt=""
                loading="lazy"
              />
            </div>
            <div
              className="o_grid_item g-height-4 g-col-lg-6 col-lg-6"
              style={{
                zIndex: 5,
                gridArea: '18 / 7 / 22 / 13',
                '--grid-item-padding-y': '16px',
                '--grid-item-padding-x': '16px',
              }}
            >
              <h3 className="h5-fs">{featuresWall.items[1].title}</h3>
              <p>{featuresWall.items[1].description}</p>
            </div>

            {/* Item 3: Relaxing Atmosphere */}
            <div
              className="o_grid_item o_grid_item_image g-height-6 g-col-lg-3 col-lg-3 o_colored_level"
              style={{
                zIndex: 6,
                gridArea: '6 / 10 / 12 / 13',
                '--grid-item-padding-y': '0px',
                '--grid-item-padding-x': '16px',
              }}
            >
              <img
                src={featuresWall.items[2].image}
                alt=""
                className="img img-fluid rounded-circle"
                loading="lazy"
              />
            </div>
            <div
              className="o_grid_item g-height-4 g-col-lg-3 col-lg-3"
              style={{
                zIndex: 7,
                gridArea: '12 / 10 / 16 / 13',
                '--grid-item-padding-y': '16px',
                '--grid-item-padding-x': '16px',
              }}
            >
              <h3 className="h5-fs">{featuresWall.items[2].title}&nbsp;</h3>
              <p>{featuresWall.items[2].description}&nbsp;</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Image Frame Section */}
      <section className="s_image_frame o_colored_level o_cc pt64 pb64 o_cc4" data-name="Image Frame">
        <div
          className="o_we_shape o_html_builder_Bold_13"
          style={{ backgroundImage: `url("${imageFrame.shapeImage}")` }}
        />
        <div className="container">
          <div className="row o_grid_mode">
            <div
              className="o_grid_item o_grid_item_image g-height-11 g-col-lg-12 col-lg-12 order-lg-0 rounded overflow-hidden o_colored_level"
              style={{
                gridArea: '1 / 1 / 12 / 13',
                '--grid-item-padding-x': '0px',
                '--grid-item-padding-y': '0px',
                borderRadius: '6.4px',
                order: 1,
              }}
            >
              <img
                src={imageFrame.image}
                className="img img-fluid mx-auto"
                alt=""
                loading="lazy"
              />
            </div>
            <div
              className="o_grid_item g-height-4 g-col-lg-5 col-10 offset-1 col-lg-5 offset-lg-0 order-lg-0 rounded o_cc o_cc1 o_colored_level"
              style={{
                zIndex: 1,
                gridArea: '7 / 7 / 11 / 12',
                '--grid-item-padding-x': '32px',
                '--grid-item-padding-y': '10px',
                order: 0,
              }}
            >
              <h2 className="h3-fs">{imageFrame.heading}</h2>
              <p className="lead">{imageFrame.lead}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Call to Action Section */}
      <section className="s_call_to_action o_cc o_cc5 pt128 pb128 o_colored_level" data-name="Call to Action">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center o_colored_level">
              <h2>{cta.lines[0]}</h2>
              <h2>{cta.lines[1]}</h2>
              <p className="lead">{cta.lead}&nbsp;</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
