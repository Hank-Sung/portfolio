import React, { useState } from 'react'

/**
 * Base64 編碼的 SVG 錯誤占位圖
 * 顯示一個帶有圖片圖標的灰色占位符
 */
const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg=='

/**
 * ImageWithFallback 組件
 * 
 * 功能：
 * - 自動處理圖片加載失敗的情況
 * - 當圖片無法加載時，顯示預設的錯誤占位圖
 * - 保留原始圖片 URL 在 data-original-url 屬性中，方便調試
 * 
 * @param props - 標準的 HTML img 元素屬性
 * @returns 成功時返回 img 元素，失敗時返回帶有占位圖的 div 容器
 */
export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  // 追蹤圖片是否加載失敗
  const [didError, setDidError] = useState(false)

  /**
   * 處理圖片加載錯誤事件
   * 當圖片無法加載時，將錯誤狀態設為 true
   */
  const handleError = () => {
    setDidError(true)
  }

  // 解構 props，分離需要特殊處理的屬性
  const { src, alt, style, className, ...rest } = props

  // 如果圖片加載失敗，顯示錯誤占位圖
  if (didError) {
    return (
      <div
        className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
        style={style}
      >
        <div className="flex items-center justify-center w-full h-full">
          <img
            src={ERROR_IMG_SRC}
            alt={alt ?? 'Error loading image'}
            {...rest}
            data-original-url={src}
          />
        </div>
      </div>
    )
  }

  // 正常情況下，渲染原始圖片
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      {...rest}
      onError={handleError}
    />
  )
}
