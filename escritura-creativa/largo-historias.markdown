---
# Feel free to add content and custom Front Matter to this file.
# To modify the layout, see https://jekyllrb.com/docs/themes/#overriding-theme-defaults

layout: page-sidebar-right
title: Longitud de historias de ficción
seo_title: Rangos de palabras para ficción
seo_description: "Consulta los rangos de palabras para ficción flash, ficción corta, noveleta, novela corta y novela; planifica historias y revisa las bases editoriales."
keywords: "longitud de historias, palabras de ficción, ficción flash, ficción corta, noveleta, novela corta, novela"
permalink: /escritura-creativa/largo-historias/
ads_enabled: true
ads_type: both
---

## Rangos generales de ficción

El conteo de palabras permite comparar la extensión de una historia con categorías editoriales habituales. Usa estos rangos como referencia para planificar y describir tus textos; las bases de una editorial o convocatoria pueden establecer límites distintos.

<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <caption class="caption-top">Rangos de palabras usados en esta guía para clasificar ficción.</caption>
    <thead>
      <tr>
        <th scope="col">Categoría</th>
        <th scope="col">Longitud en palabras</th>
      </tr>
    </thead>
    <tbody>
      {% for rango in site.data.categorias_ficcion.rangos %}
      <tr>
        <th scope="row">{{ rango.etiqueta }}</th>
        <td>{{ rango.limite }}</td>
      </tr>
      {% endfor %}
    </tbody>
  </table>
</div>

## Rangos orientativos para novelas

La siguiente escala ofrece referencias adicionales para novelas. Estas etiquetas también son orientativas: consulta las condiciones específicas de cada editorial o convocatoria.

<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <caption class="caption-top">Escala orientativa de extensión para novelas.</caption>
    <thead>
      <tr>
        <th scope="col">Referencia</th>
        <th scope="col">Longitud en palabras</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">Novela demasiado corta</th><td>Menos de 70.000</td></tr>
      <tr><th scope="row">Novela posiblemente demasiado corta</th><td>70.000–79.999</td></tr>
      <tr><th scope="row">Novela de extensión ideal</th><td>80.000–89.999</td></tr>
      <tr><th scope="row">Novela de extensión generalmente segura</th><td>90.000–99.999</td></tr>
      <tr><th scope="row">Novela posiblemente demasiado larga</th><td>100.000–109.999</td></tr>
      <tr><th scope="row">Novela demasiado larga</th><td>110.000 o más</td></tr>
    </tbody>
  </table>
</div>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LearningResource",
  "@id": {{ page.url | absolute_url | append: "#learning-resource" | jsonify }},
  "name": {{ page.title | jsonify }},
  "description": {{ page.seo_description | jsonify }},
  "url": {{ page.url | absolute_url | jsonify }},
  "inLanguage": "es-CL",
  "learningResourceType": "Guía de referencia",
  "author": { "@id": {{ site.url | append: "#author" | jsonify }} }
}
</script>