import { PrimaryDiv, SecondaryDiv } from '@alemonjs/react-ui'
import Form from '@/pages/From'
export default function App() {
  return (
    <SecondaryDiv className="connection-page">
      <header>OpenAI　 /　模型连接</header>
      <PrimaryDiv className="connection-card w-full">
        <h1>OpenAI 连接设置</h1>
        <Form />
      </PrimaryDiv>
    </SecondaryDiv>
  )
}
