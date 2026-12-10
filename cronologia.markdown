---
layout: default
title: Cronología
seo_title: Cronología de I.A. Galdames y su obra
seo_description: "Explora la cronología de I.A. Galdames, escritor chileno: sus libros, cuentos publicados y formación en escritura creativa, con fechas y enlaces verificables."
keywords: "I.A. Galdames, Ignacio Galdames, cronología, libros, cuentos, formación, escritura creativa"
permalink: /cronologia/
ads_enabled: false
---

<p class="timeline-intro">Publicaciones y formación de I.A. Galdames, ordenadas desde el primer registro disponible.</p>

{% assign stories_with_publisher = site.cuentos | where_exp: "item", "item.nombreEditorial" %}
{% assign story_publications = stories_with_publisher | where_exp: "item", "item.nombreEditorial != 'Speedwagon Media Works'" %}
{% assign anthology_venues = site.data.mis_publicaciones.medios_adicionales | where: "tipoItem", "Antología" %}
{% assign all_books = site.libros %}
{% assign all_studies = site.data.mis_cursos.cursos %}
{% assign study_categories = "" %}
{% for study in all_studies %}
  {% capture study_category %}{% include categoria-estudio.html tipo=study.tipoItem %}{% endcapture %}
  {% assign study_category = study_category | strip %}
  {% assign study_categories = study_categories | append: "|" | append: study_category | append: "|" %}
{% endfor %}

<div class="timeline-filters" role="group" aria-label="Filtrar hitos de la cronología">
  <button class="btn btn-sm btn-warning" type="button" data-timeline-filter="book" data-active-class="btn-warning" data-outline-class="btn-outline-warning" aria-label="Mostrar u ocultar libros y antologías" aria-pressed="true" disabled>Libro o antología</button>
  {% assign story_categories = "" %}
  {% for publication in story_publications %}
    {% capture fiction_category %}{% include categoria-ficcion.html palabras=publication.palabras %}{% endcapture %}
    {% assign fiction_category = fiction_category | strip %}
    {% if fiction_category == "" %}{% assign fiction_category = "sin-clasificar" %}{% endif %}
    {% assign story_categories = story_categories | append: "|" | append: fiction_category | append: "|" %}
  {% endfor %}
  {% for range in site.data.categorias_ficcion.rangos %}
    {% assign category_marker = "|" | append: range.clave | append: "|" %}
    {% if range.clave == "ficcion-flash" or range.clave == "ficcion-corta" or story_categories contains category_marker %}
  <button class="btn btn-sm btn-warning" type="button" data-timeline-filter="{{ range.clave }}" data-active-class="btn-warning" data-outline-class="btn-outline-warning" aria-label="Mostrar u ocultar {{ range.etiqueta | downcase }}" aria-pressed="true" disabled>{{ range.etiqueta }}</button>
    {% endif %}
  {% endfor %}
  {% if story_categories contains "|sin-clasificar|" %}
  <button class="btn btn-sm btn-warning" type="button" data-timeline-filter="sin-clasificar" data-active-class="btn-warning" data-outline-class="btn-outline-warning" aria-label="Mostrar u ocultar publicaciones con extensión no registrada" aria-pressed="true" disabled>Extensión no registrada</button>
  {% endif %}
  {% if study_categories contains "|professional|" %}
  <button class="btn btn-sm btn-primary" type="button" data-timeline-filter="professional" data-active-class="btn-primary" data-outline-class="btn-outline-primary" aria-label="Mostrar u ocultar certificaciones profesionales" aria-pressed="true" disabled>Certificación profesional</button>
  {% endif %}
  {% if study_categories contains "|certificate|" %}
  <button class="btn btn-sm btn-primary" type="button" data-timeline-filter="certificate" data-active-class="btn-primary" data-outline-class="btn-outline-primary" aria-label="Mostrar u ocultar certificaciones" aria-pressed="true" disabled>Certificación</button>
  {% endif %}
  {% if study_categories contains "|diploma|" %}
  <button class="btn btn-sm btn-primary" type="button" data-timeline-filter="diploma" data-active-class="btn-primary" data-outline-class="btn-outline-primary" aria-label="Mostrar u ocultar diplomados" aria-pressed="true" disabled>Diplomado</button>
  {% endif %}
  {% if study_categories contains "|specialization|" %}
  <button class="btn btn-sm btn-primary" type="button" data-timeline-filter="specialization" data-active-class="btn-primary" data-outline-class="btn-outline-primary" aria-label="Mostrar u ocultar programas de especialización" aria-pressed="true" disabled>Programa de especialización</button>
  {% endif %}
  {% if study_categories contains "|course|" %}
  <button class="btn btn-sm btn-primary" type="button" data-timeline-filter="course" data-active-class="btn-primary" data-outline-class="btn-outline-primary" aria-label="Mostrar u ocultar cursos" aria-pressed="true" disabled>Curso</button>
  {% endif %}
  {% if study_categories contains "|workshop|" %}
  <button class="btn btn-sm btn-primary" type="button" data-timeline-filter="workshop" data-active-class="btn-primary" data-outline-class="btn-outline-primary" aria-label="Mostrar u ocultar talleres" aria-pressed="true" disabled>Taller</button>
  {% endif %}
</div>
<p class="visually-hidden" data-timeline-status aria-live="polite"></p>

{% assign timeline_date_values = "" %}
{% for publication in story_publications %}
  {% if publication.fechaPublicacion %}
    {% assign date_key = publication.fechaPublicacion | date: "%Y-%m-%d" %}
    {% assign timeline_date_values = timeline_date_values | append: date_key | append: "|" %}
  {% endif %}
{% endfor %}
{% for anthology in anthology_venues %}
  {% if anthology.fechaItem %}
    {% assign date_key = anthology.fechaItem | date: "%Y-%m-%d" %}
    {% assign timeline_date_values = timeline_date_values | append: date_key | append: "|" %}
  {% endif %}
{% endfor %}
{% for book in all_books %}
  {% if book.fechaPublicacion %}
    {% assign date_key = book.fechaPublicacion | date: "%Y-%m-%d" %}
    {% assign timeline_date_values = timeline_date_values | append: date_key | append: "|" %}
  {% endif %}
{% endfor %}
{% for study in all_studies %}
  {% if study.fechaItem %}
    {% assign date_key = study.fechaItem | date: "%Y-%m-%d" %}
    {% assign timeline_date_values = timeline_date_values | append: date_key | append: "|" %}
  {% endif %}
{% endfor %}
{% assign timeline_dates = timeline_date_values | split: "|" | uniq | sort %}

<ol class="timeline" aria-label="Cronología de publicaciones y estudios">
  {% for timeline_date in timeline_dates %}
    {% assign normalized_date = timeline_date %}
    {% for book in all_books %}
      {% assign book_date = book.fechaPublicacion | date: "%Y-%m-%d" %}
      {% if book.fechaPublicacion and book_date == normalized_date and book.nombreItem %}
        <li class="timeline-item timeline-item--book" data-timeline-item data-category="book">
          <article class="timeline-card">
            <span class="timeline-card__kind">Libro o antología</span>
            <time class="timeline-card__date" datetime="{{ normalized_date }}">{{ book.fechaPublicacion | date: "%d/%m/%Y" }}</time>
            <h2 class="timeline-card__title"><a href="{{ book.url | relative_url }}">{{ book.nombreItem | escape }}</a></h2>
            {% if book.nombreEditorial %}<p class="timeline-card__detail">{{ book.nombreEditorial | escape }}</p>{% endif %}
          </article>
        </li>
      {% endif %}
    {% endfor %}

    {% for publication in story_publications %}
      {% assign publication_date = publication.fechaPublicacion | date: "%Y-%m-%d" %}
      {% if publication.fechaPublicacion and publication_date == normalized_date %}
        {% capture fiction_category %}{% include categoria-ficcion.html palabras=publication.palabras %}{% endcapture %}
        {% assign fiction_category = fiction_category | strip %}
        {% if fiction_category == "" %}{% assign fiction_category = "sin-clasificar" %}{% endif %}
        {% assign fiction_category_data = site.data.categorias_ficcion.rangos | where: "clave", fiction_category | first %}
        <li class="timeline-item timeline-item--{{ fiction_category }}" data-timeline-item data-category="{{ fiction_category }}">
          <article class="timeline-card">
            <span class="timeline-card__kind">{% if fiction_category_data %}{{ fiction_category_data.etiqueta }}{% else %}Extensión no registrada{% endif %}</span>
            <time class="timeline-card__date" datetime="{{ normalized_date }}">{{ publication.fechaPublicacion | date: "%d/%m/%Y" }}</time>
            <h2 class="timeline-card__title">{% include autor-publicacion-link.html story=publication %}</h2>
            {% if publication.nombreEditorial %}
              <p class="timeline-card__detail">
                {% if publication.urlItem %}<a href="{{ publication.urlItem | escape }}" target="_blank" rel="noopener noreferrer">{{ publication.nombreEditorial | escape }}<span class="visually-hidden"> (se abre en una pestaña nueva)</span></a>{% else %}{{ publication.nombreEditorial | escape }}{% endif %}
              </p>
            {% endif %}
          </article>
        </li>
      {% endif %}
    {% endfor %}

    {% for anthology in anthology_venues %}
      {% assign anthology_date = anthology.fechaItem | date: "%Y-%m-%d" %}
      {% if anthology.fechaItem and anthology_date == normalized_date %}
        <li class="timeline-item timeline-item--book" data-timeline-item data-category="book">
          <article class="timeline-card">
            <span class="timeline-card__kind">Antología</span>
            <time class="timeline-card__date" datetime="{{ normalized_date }}">{{ anthology.fechaItem | date: "%d/%m/%Y" }}</time>
            <h2 class="timeline-card__title">{{ anthology.nombreItem | escape }}</h2>
            <p class="timeline-card__detail">Publicación en antología</p>
          </article>
        </li>
      {% endif %}
    {% endfor %}

    {% for study in all_studies %}
      {% assign study_date = study.fechaItem | date: "%Y-%m-%d" %}
      {% if study.fechaItem and study_date == normalized_date and study.nombreItem %}
        {% assign study_type = study.tipoItem | default: "Curso" | strip %}
        {% capture study_category %}{% include categoria-estudio.html tipo=study_type %}{% endcapture %}
        {% assign study_category = study_category | strip %}
        {% case study_category %}
          {% when "professional" %}{% assign study_label = "Certificación profesional" %}
          {% when "certificate" %}{% assign study_label = "Certificación" %}
          {% when "diploma" %}{% assign study_label = "Diplomado" %}
          {% when "specialization" %}{% assign study_label = "Programa de especialización" %}
          {% when "workshop" %}{% assign study_label = "Taller" %}
          {% else %}{% assign study_label = "Curso" %}
        {% endcase %}
        <li class="timeline-item timeline-item--{{ study_category }}" data-timeline-item data-category="{{ study_category }}">
          <article class="timeline-card">
            <span class="timeline-card__kind">{{ study_label | escape }}</span>
            <time class="timeline-card__date" datetime="{{ normalized_date }}">{{ study.fechaItem | date: "%d/%m/%Y" }}</time>
            <h2 class="timeline-card__title">
              {% if study.urlItem contains "://" %}
                <a href="{{ study.urlItem | escape }}" target="_blank" rel="noopener noreferrer">{{ study.nombreItem | strip | escape }}<span class="visually-hidden"> (se abre en una pestaña nueva)</span></a>
              {% elsif study.urlItem %}
                <a href="{{ study.urlItem | relative_url }}" target="_blank" rel="noopener noreferrer">{{ study.nombreItem | strip | escape }}<span class="visually-hidden"> (se abre en una pestaña nueva)</span></a>
              {% else %}
                {{ study.nombreItem | strip | escape }}
              {% endif %}
            </h2>
            {% if study.institucionItem %}<p class="timeline-card__detail">{{ study.institucionItem | escape }}</p>{% endif %}
          </article>
        </li>
      {% endif %}
    {% endfor %}
  {% endfor %}
</ol>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": {{ page.seo_title | jsonify }},
  "url": {{ page.url | absolute_url | jsonify }},
  "about": { "@id": {{ site.url | append: "#author" | jsonify }} }
}
</script>
<script src="{{ '/assets/js/cronologia.js' | relative_url }}" defer></script>
