import { Card, CardBody, CardTitle, CardSubtitle } from 'reactstrap';
import PropTypes from 'prop-types';

const ComponentCard = ({ children, title, subtitle }) => {
  return (
    <Card className="shadow-none">
      <CardBody className="p-4 pt-2">
        {title && (
          <CardTitle tag="h2" className="px-2 mb-2">
            {title}
          </CardTitle>
        )}
        {subtitle && (
          <CardSubtitle className="mb-3 text-muted">
            {subtitle}
          </CardSubtitle>
        )}
        <div>{children}</div>
      </CardBody>
    </Card>
  );
};

ComponentCard.propTypes = {
  children: PropTypes.node,
  title: PropTypes.string,
  subtitle: PropTypes.node,
};

export default ComponentCard;
