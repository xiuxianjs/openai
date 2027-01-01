import { Button, Input } from '@alemonjs/react-ui'
import React, { useEffect, useState } from 'react'

export default function Form() {
  const [formData, setFormData] = useState({
    baseURL: '',
    apiKey: '',
    model: ''
  })

  const hasBridge = typeof window.createDesktopAPI === 'function'
  const [initial, setInitial] = useState(formData)
  const [attempt, retry] = useState(0)
  const [failed, setFailed] = useState(false)
  const [revealed, reveal] = useState(false)
  const [status, setStatus] = useState('桌面工作台已连接')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!hasBridge) return
    let active = true
    setFailed(false)
    const timer = window.setTimeout(() => {
      if (active) setFailed(true)
    }, 8000)
    try {
      const API = window.createDesktopAPI()
      API.onMessage(e => {
        if (!active || e.type !== 'post.config') return
        active = false
        window.clearTimeout(timer)
        const db = e.data
        const next = {
          baseURL: db?.baseURL ?? '',
          apiKey: db?.apiKey ?? '',
          model: db?.model ?? ''
        }
        setInitial(next)
        setFormData(next)
        setReady(true)
      })
      API.postMessage({ type: 'get.config' })
    } catch {
      setFailed(true)
    }
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [hasBridge, attempt])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setStatus('有未提交的更改')
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!ready || !window.createDesktopAPI) return
    try {
      const API = window.createDesktopAPI()
      API.postMessage({ type: 'save.config', data: formData })
      reveal(false)
      setInitial(formData)
      setStatus('配置已提交至桌面工作台')
    } catch {
      setStatus('提交失败，请检查工作台连接后重试')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="py-4 space-y-4">
      {ready && <p role="status">{status}</p>}
      {!ready && (
        <p role="status">
          {hasBridge ? (
            failed ? (
              <>
                读取配置失败。
                <button type="button" onClick={() => retry(n => n + 1)}>
                  重新读取
                </button>
              </>
            ) : (
              '正在读取连接配置…'
            )
          ) : (
            '当前环境未提供配置接口，请在支持此插件的桌面工作台中打开。'
          )}
        </p>
      )}
      <div>
        <label
          htmlFor="baseURL"
          className="block text-sm font-medium text-gray-700"
        >
          Base URL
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
        <button
          className="reveal"
          aria-pressed={revealed}
          type="button"
          disabled={!ready}
          onClick={() => reveal(!revealed)}
        >
          {revealed ? '隐藏密钥' : '显示密钥'}
        </button>
        <label
          htmlFor="apiKey"
          className="  block text-sm font-medium text-gray-700"
        >
          API Key
        </label>
        <Input
          disabled={!ready}
          type={revealed ? 'text' : 'password'}
          autoComplete="off"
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
          Model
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
      {ready && JSON.stringify(initial) !== JSON.stringify(formData) && (
        <button
          type="button"
          onClick={() => {
            setFormData(initial)
            reveal(false)
            setStatus('已取消修改')
          }}
        >
          取消修改
        </button>
      )}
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
