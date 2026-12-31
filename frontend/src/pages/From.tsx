import { Button, Input } from '@alemonjs/react-ui'
import React, { useEffect, useState } from 'react'

export default function Form() {
  const [formData, setFormData] = useState({
    baseURL: '',
    apiKey: '',
    model: ''
  })

  const hasBridge = typeof window.createDesktopAPI === 'function'
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!hasBridge) return
    const API = window.createDesktopAPI()
    // 监听消息
    API.onMessage(e => {
      if (e.type === 'post.config') {
        setReady(true)
        const db = e.data
        setFormData({
          baseURL: db?.baseURL ?? '',
          apiKey: db?.apiKey ?? '',
          model: db?.model ?? ''
        })
      }
    })
    API.postMessage({ type: 'get.config' })
  }, [hasBridge])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!ready || !window.createDesktopAPI) return
    const API = window.createDesktopAPI()
    API.postMessage({
      type: 'save.config',
      data: formData
    })
  }

  return (
    <form onSubmit={handleSubmit} className="py-4 space-y-4">
      {!ready && (
        <p role="status">
          {hasBridge
            ? '正在读取连接配置…'
            : '当前环境未提供配置接口，请在支持此插件的桌面工作台中打开。'}
        </p>
      )}
      <div>
        <label
          htmlFor="baseURL"
          className="block text-sm font-medium text-gray-700"
        >
          baseURL
        </label>
        <Input
          disabled={!ready}
          type="text"
          id="baseURL"
          name="baseURL"
          placeholder="http://localhost:11434/v1/"
          value={formData.baseURL}
          onChange={handleChange}
          className="mt-1 block w-full p-2 border  rounded-md focus:outline-none focus:ring "
        />
      </div>
      <div>
        <label
          htmlFor="apiKey"
          className="  block text-sm font-medium text-gray-700"
        >
          apiKey
        </label>
        <Input
          disabled={!ready}
          type="text"
          id="apiKey"
          name="apiKey"
          value={formData.apiKey}
          onChange={handleChange}
          className="mt-1 block w-full p-2 border  rounded-md focus:outline-none focus:ring "
        />
      </div>
      <div>
        <label
          htmlFor="model"
          className="  block text-sm font-medium text-gray-700"
        >
          model
        </label>
        <Input
          disabled={!ready}
          type="text"
          id="model"
          name="model"
          value={formData.model}
          onChange={handleChange}
          placeholder="llama3.2"
          className="mt-1 block w-full p-2 border  rounded-md focus:outline-none focus:ring "
        />
      </div>
      <Button
        disabled={!ready}
        type="submit"
        className="w-full  p-2 rounded-md  transition duration-200"
      >
        保存
      </Button>
    </form>
  )
}
