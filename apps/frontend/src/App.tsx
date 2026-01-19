import { Button } from '@mantine/core'
import { useTranslation } from 'react-i18next'

function App() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">{t('app.title')}</h1>
      <Button>{t('app.button')}</Button>
    </div>
  )
}

export default App
