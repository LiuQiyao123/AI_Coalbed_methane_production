import { Avatar, Button, Card, Input, List, Space, Tag } from 'antd';
import { useState } from 'react';

type Msg = { id: string; role: 'user' | 'assistant'; text: string; refs?: string[] };

export default function AIAssistant() {
  const [messages, setMessages] = useState<Msg[]>([
    { id: 'm1', role: 'assistant', text: '你好，我是 AI 排采工程师。你可以询问异常原因或请求制度设计建议。' },
  ]);
  const [input, setInput] = useState('请给井-101 制定 7 天排采制度建议');

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Msg = { id: Math.random().toString(), role: 'user', text: input };
    const aiMsg: Msg = {
      id: Math.random().toString(),
      role: 'assistant',
      text: '建议：1) 将泵速下调 8% 持续 24h；2) 阀门开度 45%→40%；预计日产提升 5–8%。',
      refs: ['知识库: 液面过高处理', '规则: gasRate < 20 触发'],
    };
    setMessages((arr) => [...arr, userMsg, aiMsg]);
    setInput('');
  };

  return (
    <div className="page">
      <Card title="AI 排采工程师">
        <List
          dataSource={messages}
          renderItem={(m) => (
            <List.Item>
              <List.Item.Meta
                avatar={<Avatar>{m.role === 'assistant' ? 'AI' : '我'}</Avatar>}
                title={m.role === 'assistant' ? 'AI' : '用户'}
                description={m.text}
              />
              <Space>
                {m.refs?.map((r) => (
                  <Tag key={r} color="blue">{r}</Tag>
                ))}
                {m.role === 'assistant' && <Button type="link">一键采纳为制度</Button>}
              </Space>
            </List.Item>
          )}
        />
        <Space.Compact style={{ width: '100%' }}>
          <Input value={input} onChange={(e) => setInput(e.target.value)} onPressEnter={send} placeholder="询问异常/请求建议..." />
          <Button type="primary" onClick={send}>发送</Button>
        </Space.Compact>
      </Card>
    </div>
  );
}


