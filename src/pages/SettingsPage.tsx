import { Card, Form, Input, Select, Switch, Button, Divider, Typography, Space, Row, Col, Slider, Tag } from 'antd';
import { Settings, Shield, Bell, Palette, Database, Bot, Save } from 'lucide-react';
import { useStore } from '../store/useStore';

const { Title, Text, Paragraph } = Typography;

export default function SettingsPage() {
  const { darkMode, toggleDarkMode } = useStore();

  return (
    <div style={{ maxWidth: 900 }}>
      <Row gutter={[16, 16]}>
        {/* General Settings */}
        <Col xs={24}>
          <Card
            title={
              <Space>
                <Settings size={16} />
                <span>General Settings</span>
              </Space>
            }
          >
            <Form layout="vertical">
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item label="Application Name">
                    <Input defaultValue="TCS Command Center" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="Organization">
                    <Input defaultValue="The Compliance Store" />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item label="Default Language">
                    <Select defaultValue="en" options={[
                      { value: 'en', label: 'English' },
                      { value: 'es', label: 'Spanish' },
                      { value: 'fr', label: 'French' },
                    ]} />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="Timezone">
                    <Select defaultValue="utc-5" options={[
                      { value: 'utc-5', label: 'EST (UTC-5)' },
                      { value: 'utc-8', label: 'PST (UTC-8)' },
                      { value: 'utc+0', label: 'GMT (UTC+0)' },
                      { value: 'utc+5.5', label: 'IST (UTC+5:30)' },
                    ]} />
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Card>
        </Col>

        {/* Appearance */}
        <Col xs={24}>
          <Card
            title={
              <Space>
                <Palette size={16} />
                <span>Appearance</span>
              </Space>
            }
          >
            <Form layout="vertical">
              <Form.Item label="Dark Mode">
                <Space>
                  <Switch checked={darkMode} onChange={toggleDarkMode} />
                  <Text type="secondary">{darkMode ? 'Enabled' : 'Disabled'}</Text>
                </Space>
              </Form.Item>
              <Form.Item label="Dashboard Density">
                <Select defaultValue="comfortable" options={[
                  { value: 'compact', label: 'Compact' },
                  { value: 'comfortable', label: 'Comfortable' },
                  { value: 'spacious', label: 'Spacious' },
                ]} style={{ width: 200 }} />
              </Form.Item>
              <Form.Item label="Default Dashboard Refresh Interval">
                <Select defaultValue="30" options={[
                  { value: '15', label: 'Every 15 seconds' },
                  { value: '30', label: 'Every 30 seconds' },
                  { value: '60', label: 'Every minute' },
                  { value: '300', label: 'Every 5 minutes' },
                  { value: '0', label: 'Manual only' },
                ]} style={{ width: 200 }} />
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* Notifications */}
        <Col xs={24}>
          <Card
            title={
              <Space>
                <Bell size={16} />
                <span>Notification Settings</span>
              </Space>
            }
          >
            <Form layout="vertical">
              <Form.Item label="Content Gap Alerts">
                <Space>
                  <Switch defaultChecked />
                  <Text type="secondary">Alert when zero-result queries exceed threshold</Text>
                </Space>
              </Form.Item>
              <Form.Item label="System Health Alerts">
                <Space>
                  <Switch defaultChecked />
                  <Text type="secondary">Alert when services experience degradation</Text>
                </Space>
              </Form.Item>
              <Form.Item label="Ingestion Notifications">
                <Space>
                  <Switch defaultChecked />
                  <Text type="secondary">Notify on document ingestion success/failure</Text>
                </Space>
              </Form.Item>
              <Form.Item label="Alert Threshold (Zero-result searches)">
                <Slider defaultValue={20} min={5} max={100} marks={{ 5: '5', 20: '20', 50: '50', 100: '100' }} style={{ maxWidth: 400 }} />
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* AI/Chat Settings */}
        <Col xs={24}>
          <Card
            title={
              <Space>
                <Bot size={16} />
                <span>AI Assistant Settings</span>
              </Space>
            }
          >
            <Form layout="vertical">
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item label="LLM Provider">
                    <Select defaultValue="openai" options={[
                      { value: 'openai', label: 'OpenAI GPT-4' },
                      { value: 'anthropic', label: 'Anthropic Claude' },
                      { value: 'azure', label: 'Azure OpenAI' },
                    ]} />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="Temperature">
                    <Slider defaultValue={0.3} min={0} max={1} step={0.1} marks={{ 0: '0', 0.5: '0.5', 1: '1' }} />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item label="Max Response Tokens">
                <Select defaultValue="2048" options={[
                  { value: '512', label: '512 tokens' },
                  { value: '1024', label: '1024 tokens' },
                  { value: '2048', label: '2048 tokens' },
                  { value: '4096', label: '4096 tokens' },
                ]} style={{ width: 200 }} />
              </Form.Item>
              <Form.Item label="Include Sources in Responses">
                <Space>
                  <Switch defaultChecked />
                  <Text type="secondary">Show source documents used for RAG responses</Text>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        {/* Data Source Settings */}
        <Col xs={24}>
          <Card
            title={
              <Space>
                <Database size={16} />
                <span>Data Source Configuration</span>
              </Space>
            }
          >
            <Form layout="vertical">
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item label="Vector Database">
                    <Input defaultValue="qdrant://localhost:6333" />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="PostgreSQL">
                    <Input defaultValue="postgresql://localhost:5432/tcs" />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col xs={24} md={12}>
                  <Form.Item label="Embedding Model">
                    <Select defaultValue="text-3-large" options={[
                      { value: 'text-3-large', label: 'text-embedding-3-large' },
                      { value: 'text-3-small', label: 'text-embedding-3-small' },
                      { value: 'ada-002', label: 'text-embedding-ada-002' },
                    ]} />
                  </Form.Item>
                </Col>
                <Col xs={24} md={12}>
                  <Form.Item label="Chunk Size">
                    <Select defaultValue="512" options={[
                      { value: '256', label: '256 tokens' },
                      { value: '512', label: '512 tokens' },
                      { value: '1024', label: '1024 tokens' },
                    ]} />
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Card>
        </Col>

        {/* Save Button */}
        <Col xs={24}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <Button>Reset to Defaults</Button>
            <Button type="primary" icon={<Save size={14} />}>
              Save Settings
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  );
}
