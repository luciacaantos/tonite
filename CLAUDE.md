# Normas para Claude en este proyecto

## ElevenLabs: preguntar siempre antes de gastar caracteres

ElevenLabs cobra por cada carácter de texto que se convierte en voz, y el plan tiene un límite al mes. Antes de cualquier llamada que genere audio (muestras incluidas):

1. Di qué se va a generar: qué frases y con qué voz.
2. Di cuántos caracteres se van a gastar exactamente: la suma de la longitud de los textos que se convierten en voz.
3. Di cuántos quedarán en el plan después. Consultar el saldo es gratis: `GET https://api.elevenlabs.io/v1/user/subscription`, campos `character_count` y `character_limit`.
4. Espera a que la usuaria diga que sí. Sin un sí explícito, no se genera nada.

Ejemplo: «Esto gastará 523 caracteres (te quedarán unos 34.800 de 40.000). ¿Lo genero?»

## Plan de empresa: comentario de la profesora a la tercera entrega

Texto de la profesora (diciembre de 2026), para tenerlo en cuenta en la entrega final:

> El plan económico-financiero está muy bien explicado y habéis avanzado en la validación con usuarios y con locales. Os comento algunas cuestiones de cara a la entrega final.
> El plan económico financiero está completo pero el punto débil es el inicio pues contáis con 15 locales de TONITE Local desde enero, más Premium y publicidad, cuando vosotros mismos decís que el primer año pasa por un piloto de 8 locales, y ninguno se ha comprometido todavía a pagar. Desde 2029 superáis el SOM de 30 locales y lo justificáis con el SAM.
> Como mejora, haría que las previsiones sigan las fases de la entrega 2 (8 locales en el piloto, Premium y publicidad cuando haya usuarios suficientes), redefinid el SOM si lo superáis ampliando zonas o ciudades, e incluid alguna retribución para la CEO y la dedicación del resto de socios. Relacionad el presupuesto de publicidad con los clientes que esperáis captar (coste de captación previsto) y contrastadlo con la conversión que os han dado los experimentos.

Qué hay que cumplir:

1. Las previsiones siguen las fases de la entrega 2: piloto de 8 locales el primer año; Premium y publicidad solo cuando haya usuarios suficientes (3.000-6.000).
2. Si se superan los 30 locales del SOM, se redefine el SOM ampliando zonas o ciudades (no se justifica con el SAM).
3. Hay retribución para la CEO y para la dedicación de los otros tres socios.
4. El presupuesto de marketing sale del coste de captación de usuarios y locales, contrastado con la conversión de los experimentos.
