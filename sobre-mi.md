---
layout: page-sidebar-right
title: Sobre Mí
permalink: /iagaldames/
---

# I.A. Galdames

<div class="row g-4 align-items-center" id="author-profile-intro">
	<div class="col-12 col-md-4 text-center">
		<img class="img-fluid shadow rounded" src="{{ site.author_image_path }}" alt="{{ site.author_name }}">
	</div>
	<div class="col-12 col-md-8">
		{{ site.description | markdownify }}
	</div>
</div>
## Mis Cursos

He tomado diferentes cursos, talleres y certificaciones.

Algunas de ellos son:
<p>
	{% assign sortedItems = site.data.mis_cursos.cursos | sort: "fechaItem" %}
	<ul>
		{% for miItem in sortedItems %}
			{% if miItem.nombreItem %}
				<li>{% if miItem.tipoItem %}<b>{{ miItem.tipoItem }}:</b>{% endif %} {{ miItem.nombreItem }} en {{ miItem.institucionItem }}, <small><span class="fw-lighter">{{ miItem.fechaItem }}</span></small></li>
			{% endif %}
		{% endfor %}
	</ul>
</p>

## Mis Cuentos Publicados
He publicado los siguientes cuentos en diversas revistas y antologías:

{% assign cuentosConMedio = site.cuentos | where_exp: "item", "item.nombreEditorial" %}
{% assign cuentosPublicados = cuentosConMedio | where_exp: "item", "item.nombreEditorial != 'Speedwagon Media Works'" %}
{% assign cuentosOrdenados = cuentosPublicados | sort: "fechaPublicacion" %}
<ul>
	{% for miItem in cuentosOrdenados %}
		{% if miItem.nombreItem %}
			{% capture categoriaFiccion %}{% include categoria-ficcion.html palabras=miItem.palabras %}{% endcapture %}
			{% assign categoriaFiccion = categoriaFiccion | strip %}
			{% assign categoriaFiccionData = site.data.categorias_ficcion.rangos | where: "clave", categoriaFiccion | first %}
			<li>
				<b>{% if categoriaFiccionData %}{{ categoriaFiccionData.etiqueta }}{% else %}Extensión no registrada{% endif %}:</b>
				{% include autor-publicacion-link.html story=miItem %},
				publicado en
				{% if miItem.urlItem %}<cite><a href="{{ miItem.urlItem | escape }}" target="_blank" rel="noopener noreferrer">{{ miItem.nombreEditorial | escape }}<span class="visually-hidden"> (se abre en una pestaña nueva)</span></a></cite>{% else %}<cite>{{ miItem.nombreEditorial | escape }}</cite>{% endif %}
				{% if miItem.fechaPublicacion %}<time class="fw-lighter" datetime="{{ miItem.fechaPublicacion | date: '%Y-%m-%d' }}">{{ miItem.fechaPublicacion | date: "%d/%m/%Y" }}</time>{% else %}<span class="fw-lighter">fecha no indicada</span>{% endif %}
			</li>
		{% endif %}
	{% endfor %}
</ul>

### Revistas donde he publicado

Revistas, antologías y fanzines en los que he publicado:

{% assign mediosAdicionales = site.data.mis_publicaciones.medios_adicionales %}
{% assign mediosDelAutor = site.data.mis_publicaciones.medios %}
{% assign clavesMediosTexto = "" %}
{% for registro in cuentosPublicados %}
	{% assign fechaOrden = registro.fechaPublicacion | date: "%Y%m%d" %}
	{% capture claveMedio %}{{ fechaOrden }}|{{ registro.nombreEditorial }}{% endcapture %}
	{% assign clavesMediosTexto = clavesMediosTexto | append: claveMedio | append: ";;" %}
{% endfor %}
{% for medio in mediosAdicionales %}
	{% if medio.anioItem %}
		{% assign fechaOrden = medio.anioItem | append: "9999" %}
	{% elsif medio.fechaItem %}
		{% assign fechaOrden = medio.fechaItem | date: "%Y%m%d" %}
	{% else %}
		{% assign fechaOrden = "99999999" %}
	{% endif %}
	{% capture claveMedio %}{{ fechaOrden }}|{{ medio.nombreItem }}{% endcapture %}
	{% assign clavesMediosTexto = clavesMediosTexto | append: claveMedio | append: ";;" %}
{% endfor %}
{% assign clavesMedios = clavesMediosTexto | split: ";;" | uniq | sort %}
{% assign mediosVistos = "" %}
<ul>
	{% for claveMedio in clavesMedios %}
		{% assign partesClave = claveMedio | split: "|" %}
		{% assign nombreMedio = partesClave | last %}
		{% capture marcadorMedio %}|{{ nombreMedio }}|{% endcapture %}
		{% unless mediosVistos contains marcadorMedio %}
			{% assign mediosVistos = mediosVistos | append: marcadorMedio %}
			{% assign cuentosDelMedio = cuentosOrdenados | where: "nombreEditorial", nombreMedio %}
			{% assign medioAdicional = mediosAdicionales | where: "nombreItem", nombreMedio | first %}
			{% assign medioInfo = mediosDelAutor | where: "nombreItem", nombreMedio | first %}
			{% assign medioTipo = medioInfo.tipoItem | default: medioAdicional.tipoItem %}
			{% assign anioMedio = partesClave | first | slice: 0, 4 %}
			<li>
				<strong>{{ nombreMedio | escape }}</strong>
				{% if medioTipo or anioMedio %}
					<small>({% if medioTipo %}{{ medioTipo | escape }} · {% endif %}{{ anioMedio }}{% if medioAdicional.fechaExactaIndicada == false %}; fecha exacta no indicada{% endif %})</small>
				{% endif %}
				{% if cuentosDelMedio.size > 0 %}
					<ul>
					{% for publicacion in cuentosDelMedio %}
							<li>
								{% include autor-publicacion-link.html story=publicacion %}
								{% if publicacion.fechaPublicacion %}<time class="fw-lighter" datetime="{{ publicacion.fechaPublicacion | date: '%Y-%m-%d' }}">{{ publicacion.fechaPublicacion | date: "%d/%m/%Y" }}</time>{% else %}<span class="fw-lighter">fecha no indicada</span>{% endif %}
							</li>
					{% endfor %}
					</ul>
				{% endif %}
			</li>
		{% endunless %}
	{% endfor %}
</ul>

## Mis libros

Los libros y antologías en los que aparezco son:
<p>
	{% assign librosOrdenados = site.libros | sort: "fechaPublicacion" %}
 
	<ul>
	 {% for miLibro in librosOrdenados %}
		{% if miLibro.nombreItem %}
			<li><a href="{{ miLibro.url }}"><b>{{ miLibro.nombreItem }}</b>, <small><span class="fw-lighter">{{ miLibro.fechaPublicacion }}</span></small></a></li>
		{% endif %}
		{% endfor %}
	</ul>
</p>

### Mi Trabajo

Puedes encontrar mis libros e historias en [Goodreads](https://www.goodreads.com/author/show/16542460.I_A_Galdames). También comparto regularmente actualizaciones e ideas sobre mi proceso de escritura en mis plataformas de redes sociales.

### Conéctate Conmigo

<div class="row">
	<div class="col-md-6">
		{% include redes.html %}
		</div>
</div>