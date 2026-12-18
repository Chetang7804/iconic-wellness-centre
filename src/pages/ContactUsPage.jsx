import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { siteData } from '../data/siteData';
import {
  submitContactToGoogleSheets,
  validateContactForm,
} from '../services/contactForm';

export const ContactUsPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email_from: '',
    subject: '',
    description: '',
    email_to: siteData.brand.email,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError('Please fill in the form correctly.');
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    const result = await submitContactToGoogleSheets(formData);
    setIsSubmitting(false);

    if (result.ok) {
      navigate('/contactus-thank-you');
    } else {
      setSubmitError(result.message || 'Failed to send message.');
    }
  };

  return (
    <div id="wrap" className="oe_structure oe_empty">
      <section
        className="s_form_aside pt48 pb120 o_colored_level o_cc o_cc4"
        data-name="Form Aside"
        style={{ position: 'relative' }}
      >
        <div
          className="o_we_shape o_html_builder_Connections_14 o_shape_show_mobile"
          style={{ backgroundImage: `url("${siteData.contact.shapeImage}")` }}
        />
        <div className="container">
          <div className="row">
            <div
              className="col-12 col-lg-6 order-lg-0 o_colored_level"
              style={{ order: 1 }}
            >
              <h1 className="h2-fs">{siteData.contact.heading}</h1>
              <p className="lead">{siteData.contact.lead}</p>

              <section className="s_website_form" data-vcss="001" data-name="Form">
                <div className="container px-0">
                  <form
                    id="contactus_form"
                    onSubmit={handleSubmit}
                    noValidate
                    className="o_mark_required"
                  >
                    <div className="s_website_form_rows row">
                      <div className="mb-4 col-lg-6 s_website_form_field s_website_form_required">
                        <label
                          className="s_website_form_label"
                          style={{ width: '200px' }}
                          htmlFor="contact1"
                        >
                          <span className="s_website_form_label_content">Name</span>
                          <span className="s_website_form_mark"> *</span>
                        </label>
                        <input
                          id="contact1"
                          type="text"
                          placeholder="John Doe"
                          className={`form-control s_website_form_input ${
                            errors.name ? 'is-invalid' : ''
                          }`}
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                        {errors.name && (
                          <div className="text-red-400 text-xs mt-1">{errors.name}</div>
                        )}
                      </div>

                      <div className="mb-4 col-lg-6 s_website_form_field">
                        <label
                          className="s_website_form_label"
                          style={{ width: '200px' }}
                          htmlFor="contact2"
                        >
                          <span className="s_website_form_label_content">Phone Number</span>
                        </label>
                        <input
                          id="contact2"
                          type="tel"
                          placeholder="+1 555-555-5556"
                          className={`form-control s_website_form_input ${
                            errors.phone ? 'is-invalid' : ''
                          }`}
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                        {errors.phone && (
                          <div className="text-red-400 text-xs mt-1">{errors.phone}</div>
                        )}
                      </div>

                      <div className="mb-4 col-lg-6 s_website_form_field s_website_form_required">
                        <label
                          className="s_website_form_label"
                          style={{ width: '200px' }}
                          htmlFor="contact3"
                        >
                          <span className="s_website_form_label_content">Email</span>
                          <span className="s_website_form_mark"> *</span>
                        </label>
                        <input
                          id="contact3"
                          type="email"
                          placeholder="example@mail.com"
                          className={`form-control s_website_form_input ${
                            errors.email_from ? 'is-invalid' : ''
                          }`}
                          name="email_from"
                          value={formData.email_from}
                          onChange={handleChange}
                          required
                        />
                        {errors.email_from && (
                          <div className="text-red-400 text-xs mt-1">
                            {errors.email_from}
                          </div>
                        )}
                      </div>

                      <div className="mb-4 col-12 s_website_form_field s_website_form_required">
                        <label
                          className="s_website_form_label"
                          style={{ width: '200px' }}
                          htmlFor="contact5"
                        >
                          <span className="s_website_form_label_content">Subject</span>
                          <span className="s_website_form_mark"> *</span>
                        </label>
                        <input
                          id="contact5"
                          type="text"
                          placeholder="Describe your request"
                          className={`form-control s_website_form_input ${
                            errors.subject ? 'is-invalid' : ''
                          }`}
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                        {errors.subject && (
                          <div className="text-red-400 text-xs mt-1">
                            {errors.subject}
                          </div>
                        )}
                      </div>

                      <div className="mb-4 col-12 s_website_form_field s_website_form_required">
                        <label
                          className="s_website_form_label"
                          style={{ width: '200px' }}
                          htmlFor="contact6"
                        >
                          <span className="s_website_form_label_content">Message</span>
                          <span className="s_website_form_mark"> *</span>
                        </label>
                        <textarea
                          id="contact6"
                          placeholder="Write down your message"
                          className={`form-control s_website_form_input ${
                            errors.description ? 'is-invalid' : ''
                          }`}
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          required
                          rows={6}
                        />
                        <span className="s_website_form_field_description small form-text text-muted">
                          {siteData.contact.responseNote}
                        </span>
                        {errors.description && (
                          <div className="text-red-400 text-xs mt-1">
                            {errors.description}
                          </div>
                        )}
                      </div>

                      <div className="mb-4 col-12 s_website_form_field s_website_form_dnone">
                        <input
                          id="contact7"
                          type="hidden"
                          name="email_to"
                          value={formData.email_to}
                        />
                      </div>

                      <div
                        className="mb-0 py-2 col-12 s_website_form_submit s_website_form_no_submit_label text-right"
                        data-name="Submit Button"
                      >
                        <div style={{ width: '200px' }} className="s_website_form_label" />
                        {submitError && (
                          <span
                            id="s_website_form_result"
                            className="block mb-3 text-left text-sm text-red-300"
                          >
                            {submitError}
                          </span>
                        )}
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn btn-primary s_website_form_send"
                        >
                          {isSubmitting ? 'Sending...' : siteData.contact.submitLabel}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </section>
            </div>

            <div
              className="col-12 col-lg-5 offset-lg-1 pt0 pb32 order-lg-0 o_colored_level"
              style={{ order: 0 }}
            >
              <img
                src={siteData.contact.asideImage}
                alt=""
                className="img img-fluid rounded w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="s_hr pt32 pb32 o_colored_level" data-name="Separator">
        <hr className="w-full mx-auto" />
      </div>

      <section className="s_accordion_image pt64 pb120 o_colored_level" data-name="Accordion Image">
        <div className="container">
          <div className="row items-start">
            <div className="pt16 o_colored_level col-lg-12">
              <section
                className="s_map rounded-5 pt256 pb256 o_conditional_hidden"
                data-name="Map"
              >
                <div className="map_container">
                  <iframe
                    className="s_map_embedded"
                    src={siteData.brand.mapEmbedContact}
                    width="100%"
                    height="100%"
                    title="Contact Map"
                    aria-label="Map"
                  />
                  <div className="s_map_color_filter" />
                </div>
                <div className="description">{siteData.brand.addressMapLabel}</div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
