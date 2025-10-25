'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  CreditCard,
  QrCode,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { useCartStore } from '@/store/useCartStore'

type PaymentMethod = 'credit' | 'pix' | 'error'
type PaymentStatus = 'idle' | 'processing' | 'success' | 'error'

export default function PagamentoPage() {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit')
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // Campos do cartão
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')

  // PIX
  const [pixCode, setPixCode] = useState('')

  const router = useRouter()

  const { getCartTotal, clearCart } = useCartStore()

  const cartTotal = getCartTotal()

  const simulatePayment = async () => {
    setPaymentStatus('processing')
    setErrorMessage('')

    // Simula processamento
    await new Promise((resolve) => setTimeout(resolve, 2000))

    if (paymentMethod === 'error') {
      setPaymentStatus('error')
      setErrorMessage(
        'Erro ao processar pagamento. Tente novamente ou use outro método.'
      )
      return
    }

    if (paymentMethod === 'credit') {
      // Validação básica do cartão
      if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
        setPaymentStatus('error')
        setErrorMessage('Preencha todos os campos do cartão')
        return
      }

      if (cardNumber.replace(/\s/g, '').length < 16) {
        setPaymentStatus('error')
        setErrorMessage('Número do cartão inválido')
        return
      }
    }

    setPaymentStatus('success')
    clearCart()

    // Redireciona após 3 segundos
    setTimeout(() => {
      router.push('/produtos')
    }, 3000)
  }

  const generatePixCode = () => {
    const code = `00020126580014BR.GOV.BCB.PIX013652040000530398654${cartTotal.toFixed(
      2
    )}5802BR5913Loja Online6009SAO PAULO62070503***6304`
    setPixCode(code)
  }

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '')
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned
    return formatted.substring(0, 19)
  }

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4)
    }
    return cleaned
  }

  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <Card className="max-w-md mx-auto text-center p-8">
            <CheckCircle2 className="h-16 w-16 mx-auto mb-4 text-green-600" />
            <h2 className="text-2xl font-bold mb-2">Pagamento Aprovado!</h2>
            <p className="text-muted-foreground mb-4">
              Seu pedido foi confirmado com sucesso
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecionando para produtos...
            </p>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-foreground mb-8">
          Finalizar Pagamento
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Método de Pagamento</CardTitle>
                <CardDescription>Escolha como deseja pagar</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={(value) => {
                    setPaymentMethod(value as PaymentMethod)
                    setErrorMessage('')
                  }}
                >
                  <Label
                    htmlFor="credit"
                    className="flex items-center space-x-2 p-4 border border-border rounded-lg mb-3 cursor-pointer hover:bg-accent"
                  >
                    <RadioGroupItem value="credit" id="credit" />
                    <span className="flex items-center gap-2 cursor-pointer flex-1">
                      <CreditCard className="h-5 w-5" />
                      <span>Cartão de Crédito</span>
                    </span>
                  </Label>

                  <Label
                    htmlFor="pix"
                    className="flex items-center space-x-2 p-4 border border-border rounded-lg mb-3 cursor-pointer hover:bg-accent"
                  >
                    <RadioGroupItem value="pix" id="pix" />
                    <span className="flex items-center gap-2 cursor-pointer flex-1">
                      <QrCode className="h-5 w-5" />
                      <span>PIX</span>
                    </span>
                  </Label>

                  <Label
                    htmlFor="error"
                    className="flex items-center space-x-2 p-4 border border-border rounded-lg cursor-pointer hover:bg-destructive/10"
                  >
                    <RadioGroupItem value="error" id="error" />
                    <span className="flex items-center gap-2 cursor-pointer flex-1">
                      <AlertCircle className="h-5 w-5 text-destructive" />
                      <span className="text-destructive">
                        Pagamento com Erro (Teste)
                      </span>
                    </span>
                  </Label>
                </RadioGroup>

                {paymentMethod === 'credit' && (
                  <div className="mt-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor="cardNumber">Número do Cartão</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(formatCardNumber(e.target.value))
                        }
                        maxLength={19}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label htmlFor="cardName">Nome no Cartão</Label>
                      <Input
                        id="cardName"
                        placeholder="NOME COMPLETO"
                        value={cardName}
                        onChange={(e) =>
                          setCardName(e.target.value.toUpperCase())
                        }
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="cardExpiry">Validade</Label>
                        <Input
                          id="cardExpiry"
                          placeholder="MM/AA"
                          value={cardExpiry}
                          onChange={(e) =>
                            setCardExpiry(formatExpiry(e.target.value))
                          }
                          maxLength={5}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <Label htmlFor="cardCvv">CVV</Label>
                        <Input
                          id="cardCvv"
                          placeholder="123"
                          value={cardCvv}
                          onChange={(e) =>
                            setCardCvv(
                              e.target.value.replace(/\D/g, '').substring(0, 4)
                            )
                          }
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'pix' && (
                  <div className="mt-6">
                    {!pixCode ? (
                      <Button
                        onClick={generatePixCode}
                        className="w-full"
                        size="lg"
                      >
                        Gerar Código PIX
                      </Button>
                    ) : (
                      <div className="flex flex-col gap-4">
                        <Alert>
                          <QrCode className="h-4 w-4" />
                          <AlertTitle>Código PIX Gerado</AlertTitle>
                          <AlertDescription>
                            Copie o código abaixo ou escaneie o QR Code
                          </AlertDescription>
                        </Alert>

                        <div className="bg-muted p-4 rounded-lg">
                          <p className="text-xs font-mono break-all">
                            {pixCode}
                          </p>
                        </div>

                        <div className="bg-white p-4 rounded-lg flex items-center justify-center">
                          <div className="w-48 h-48 bg-muted rounded-md flex items-center justify-center">
                            <QrCode className="h-24 w-24 text-muted-foreground" />
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground text-center">
                          Após realizar o pagamento, clique em: Confirmar
                          Pagamento
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {paymentMethod === 'error' && (
                  <Alert
                    variant="default"
                    className="mt-6 border-amber-500 text-amber-500"
                  >
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Atenção</AlertTitle>
                    <AlertDescription className="text-amber-500">
                      Esta opção simula um erro de pagamento para fins de teste.
                      O pagamento não será processado.
                    </AlertDescription>
                  </Alert>
                )}

                {paymentStatus === 'error' && errorMessage && (
                  <Alert variant="destructive" className="mt-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Erro no Pagamento</AlertTitle>
                    <AlertDescription>{errorMessage}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Resumo do Pedido</h3>

                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Frete</span>
                    <span className="text-green-600 font-semibold">
                      R$ 25,00
                    </span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">
                      R$ {(cartTotal + 25).toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={simulatePayment}
                  className="w-full"
                  size="lg"
                  disabled={
                    paymentStatus === 'processing' ||
                    (paymentMethod === 'pix' && !pixCode)
                  }
                >
                  {paymentStatus === 'processing' ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    'Confirmar Pagamento'
                  )}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => router.push('/carrinho')}
                  className="w-full mt-3"
                >
                  Voltar ao Carrinho
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
