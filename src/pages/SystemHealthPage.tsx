import { Row, Col } from 'antd';
import SystemHealth from '../components/dashboard/SystemHealth';
import ActivityFeed from '../components/dashboard/ActivityFeed';

export default function SystemHealthPage() {
  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <SystemHealth />
        </Col>
      </Row>
      <div style={{ height: 16 }} />
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <ActivityFeed />
        </Col>
      </Row>
    </div>
  );
}
