import PropTypes from "prop-types";

export default function Section({ children, title }) {
  return (
    <section className="component-group">
      <h2>{title}</h2>
      <div className="component-card">{children}</div>
    </section>
  );
}
Section.propTypes = {
  title: PropTypes.string,
};
