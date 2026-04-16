'use client'

import type { CSSProperties } from 'react'
import {
  Alert,
  Button,
  Card,
  Col,
  ConfigProvider,
  Empty,
  Flex,
  Input,
  Row,
  Space,
  Tag,
  Typography,
  theme,
} from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { ResultCard } from '@/components/ResultCard'
import { useScrapeSearch } from '@/hooks/use-scrape-search'

const shellStyle: CSSProperties = {
  minHeight: '100vh',
  padding: '28px 16px 48px',
  background: 'linear-gradient(160deg, #0b1220 0%, #1a0b2e 42%, #0f172a 100%)',
}

const heroTitleStyle: CSSProperties = {
  margin: 0,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  background: 'linear-gradient(90deg, #c4b5fd, #f9a8d4)',
  WebkitBackgroundClip: 'text',
  color: 'transparent',
}

const featureItems = [
  { title: '智能抓取', desc: '浏览器自动化', color: '#c4b5fd' as const },
  { title: '热度排序', desc: '按浏览量展示', color: '#93c5fd' as const },
  { title: '即时检索', desc: '回车或按钮触发', color: '#fbcfe8' as const },
]

export default function Home() {
  const { keyword, setKeyword, loading, data, error, note, search } = useScrapeSearch()
  const showEmpty = !loading && data.length === 0 && !error

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#a855f7',
          borderRadius: 10,
          colorBgContainer: 'rgba(255,255,255,0.06)',
          colorBorder: 'rgba(255,255,255,0.12)',
        },
      }}
    >
      <div style={shellStyle}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <Flex vertical align="center" gap={6}>
              <Typography.Title level={2} style={heroTitleStyle}>
                小红书数据洞察
              </Typography.Title>
              <Typography.Text type="secondary">
                关键词搜索 · 抓取笔记 · 按浏览量排序
              </Typography.Text>
            </Flex>

            <Card variant="borderless" style={{ maxWidth: 520, margin: '0 auto', width: '100%' }}>
              <Space.Compact block size="large">
                <Input
                  allowClear
                  placeholder="输入关键词"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onPressEnter={() => void search()}
                />
                <Button type="primary" loading={loading} onClick={() => void search()}>
                  抓取
                </Button>
              </Space.Compact>
            </Card>

            {note ? <Alert type="info" showIcon message={note} /> : null}
            {error ? <Alert type="error" showIcon message={error} /> : null}

            {data.length > 0 ? (
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
                  <Space size={8} align="center">
                    <Typography.Title level={4} style={{ margin: 0 }}>
                      结果
                    </Typography.Title>
                    <Tag color="purple">{data.length}</Tag>
                  </Space>
                  <Typography.Text type="secondary">按浏览量</Typography.Text>
                </Flex>
                <Row gutter={[16, 16]}>
                  {data.map((item, index) => (
                    <Col key={`${item.link}-${index}`} xs={24} md={12} xl={8}>
                      <ResultCard item={item} index={index} />
                    </Col>
                  ))}
                </Row>
              </Space>
            ) : null}

            {showEmpty ? (
              <Card variant="borderless">
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={
                    <Space direction="vertical" size={4}>
                      <Typography.Text strong>开始搜索</Typography.Text>
                      <Typography.Text type="secondary">
                        输入关键词后点击「抓取」或按回车
                      </Typography.Text>
                    </Space>
                  }
                />
                <Row gutter={[12, 12]} style={{ marginTop: 8 }}>
                  {featureItems.map((f) => (
                    <Col key={f.title} xs={24} sm={8}>
                      <Card size="small" variant="borderless" styles={{ body: { padding: '12px 14px' } }}>
                        <Typography.Text strong style={{ color: f.color }}>
                          {f.title}
                        </Typography.Text>
                        <div>
                          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                            {f.desc}
                          </Typography.Text>
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Card>
            ) : null}
          </Space>
        </div>
      </div>
    </ConfigProvider>
  )
}
