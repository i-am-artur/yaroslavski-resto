import { languageSelect } from '../../instances/languages/components/languageSelect/es';
import { CommonT } from './ua';

export const commonT = {
  ...languageSelect,
  logoAlt: 'Logotipo del restaurante Yaroslavskiy',
  aria: {
    languageSelect: 'Selección de idioma',
    categorySelect: 'Selección de categoría',
  },
  modeSwitch: {
    label: 'Modo de pedido',
    eatIn: 'En el local',
    delivery: 'A domicilio',
  },
  tableSession: {
    expired: 'Su sesión de mesa ha caducado. Escanee el código QR de nuevo',
  },
  callService: {
    callWaiter: 'Llamar al camarero',
  },
  showBasket: {
    order: 'Mi pedido',
  },
  product: {
    addToOrder: 'Añadir al pedido',
    addedToOrder: 'Añadido al pedido',
    loading: 'Cargando…',
  },
  basket: {
    item: 'Plato',
    quantity: 'Cantidad',
    total: 'Total',
    placeOrder: 'Hacer el pedido',
    thankYou: '¡Gracias por su pedido!',
    backToMenu: 'Volver al menú',
    orderError: 'Algo salió mal. Inténtelo de nuevo',
  },
  contacts: {
    name: 'Nombre',
    address: 'Dirección',
    phone: 'Teléfono',
    email: 'Correo electrónico',
    comment: 'Comentario',
    fieldRequired: 'Este campo es obligatorio',
    required: 'Obligatorio',
    cashOnDelivery: 'Pago en efectivo a la entrega.',
    deliveryPrice:
      'El coste de la entrega depende del distrito de la ciudad y se le comunicará al confirmar el pedido.',
    personalData:
      'Sus datos personales se utilizarán para procesar su pedido, mejorar su experiencia en este sitio web y para otros fines descritos en nuestra',
    privacyPolicyLink: 'política de privacidad',
    acceptTerms: 'He leído y acepto las condiciones del sitio web',
  },
  announcement: {
    greeting: '¡Queridos amantes de la buena comida!',
    congrats: '¡Feliz Navidad y próspero Año Nuevo!',
    wish: '¡Que vuestra ensalada Olivier esté siempre fresca y vuestras mandarinas, jugosas!',
    closedIntro: 'Con el corazón encogido y una copa de champán en la mano, anunciamos:',
    closedDates: '¡Nuestro restaurante cierra el 1 y el 2 de enero!',
    why: '¿Por qué? Porque hasta los cocineros merecen una ensalada Olivier y una serie bajo la manta. Sentimos de verdad dejaros con hambre: ¡una tragedia a la altura de «olvidé comprar mandarinas»!',
    reopen:
      'Pero ¡no estéis tristes! A partir del 3 de enero os recibiremos de nuevo con los brazos abiertos (y los platos llenos).',
    offer:
      'Venid: os invitamos a nuestra ensalada especial «Détox posfiestas», ¡con descuento por confiar en que volveríamos!',
    signOff: 'Con cariño y apetito,',
    signature: 'Vuestro restaurante Yaroslavskiy',
  },
} satisfies CommonT;

export default commonT;
