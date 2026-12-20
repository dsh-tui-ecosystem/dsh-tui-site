import DeepyMark from './DeepyMark'

interface Props {
  className?: string
  float?: boolean
}

/** 品牌像素小鲸鱼 —— 统一复用顶栏完整的 32×21 Deepy 像素路径，并保留轻柔漂浮态 */
export default function PixelWhale({ className = '', float = true }: Props) {
  return (
    <DeepyMark
      className={`${float ? 'whale-float ' : ''}${className}`}
    />
  )
}
