/* eslint-disable react-hooks/refs */
'use client'
import { useRef } from 'react'
import { Provider } from 'react-redux'
import { makeStore, AppStore } from '../lib/store'

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const storeRef = useRef<AppStore>(null)

  if (!storeRef.current) {
    // Store örneğini ilk render'da oluşturuyoruz.
    // Bu, istemci tarafında tekrar render durumlarında store'un sıfırlanmasını önler.
    storeRef.current = makeStore()
    
    // Opsiyonel: Eğer başlangıç verisi yüklemek isterseniz:
    // storeRef.current.dispatch(initializeCount(count))
  }

  return <Provider store={storeRef.current}>{children}</Provider>
}