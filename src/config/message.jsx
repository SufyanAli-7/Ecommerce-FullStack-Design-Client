import { message } from 'antd'

export const authMessage = {
  success: (title, description) => {
    message.success({
      content: description ? `${title}: ${description}` : title,
    })
  },
  error: (title, description) => {
    message.error({
      content: description ? `${title}: ${description}` : title,
    })
  },
  warning: (title, description) => {
    message.warning({
      content: description ? `${title}: ${description}` : title,
    })
  }
}
