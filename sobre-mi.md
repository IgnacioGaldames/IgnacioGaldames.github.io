---
layout: page-sidebar-right
title: Sobre Mí
permalink: /iagaldames/
---

# I.A. Galdames

<img class="img-fluid shadow rounded" src="{{site.author_image_path}}" alt="{{ site.author_name }}">
{{ site.description | safeHTML}}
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

{% assign cuentosOrdenados = site.data.mis_publicaciones.publicaciones | sort: "fechaItem" | reverse %}
<ul>
	{% for miItem in cuentosOrdenados %}
		{% if miItem.nombreItem %}
			{% assign tituloPublicacion = miItem.nombreItem | downcase %}
			{% assign cuentoPagina = nil %}
			{% for cuento in site.cuentos %}
				{% assign tituloCuento = cuento.nombreItem | downcase %}
				{% if tituloPublicacion contains tituloCuento %}
					{% assign cuentoPagina = cuento %}
					{% break %}
				{% endif %}
			{% endfor %}
			{% assign tipoFiccion = miItem.tipoItem | split: " - " | first %}
			{% assign nombreMedio = miItem.institucionItem %}
			{% if nombreMedio == "El Axioma Revista" %}
				{% assign nombreMedio = "Revista Axioma" %}
			{% endif %}
			<li>
				<b>{{ tipoFiccion }}:</b>
				{% if cuentoPagina.url %}<a href="{{ cuentoPagina.url | relative_url }}">{{ miItem.nombreItem }}</a>{% else %}{{ miItem.nombreItem }}{% endif %}.
				{% if miItem.nombreItem == "Sintonizando el mañana" %}
					Publicado en la antología <cite>En el umbral de realidades alternas</cite> de la revista <cite>{{ nombreMedio }}</cite>.
				{% elsif nombreMedio == "Neon Dreams and Nightmares" %}
					Publicado en la antología <cite>{{ nombreMedio }}</cite>.
				{% elsif miItem.tipoItem contains "Fanzine" %}
					Publicado en el fanzine <cite>{{ nombreMedio }}</cite>.
				{% elsif nombreMedio contains "Revista" %}
					Publicado en <cite>{{ nombreMedio }}</cite>.
				{% else %}
					Publicado en la revista <cite>{{ nombreMedio }}</cite>.
				{% endif %}
				<time class="fw-lighter" datetime="{{ miItem.fechaItem | date: '%Y-%m-%d' }}">{{ miItem.fechaItem | date: "%d/%m/%Y" }}</time>
			</li>
		{% endif %}
	{% endfor %}
</ul>

### Revistas donde he publicado

Ordenadas por la fecha de mi primera publicación registrada en cada revista:

{% assign publicacionesOrdenadas = site.data.mis_publicaciones.publicaciones | sort: "fechaItem" %}
{% assign revistasVistas = "" %}
<ul>
	{% for miItem in publicacionesOrdenadas %}
		{% if miItem.nombreItem and miItem.institucionItem != "Neon Dreams and Nightmares" and miItem.institucionItem != "Weird Review" %}
			{% assign nombreRevista = miItem.institucionItem %}
			{% if nombreRevista == "El Axioma Revista" %}
				{% assign nombreRevista = "Revista Axioma" %}
			{% endif %}
			{% capture marcadorRevista %}|{{ nombreRevista }}|{% endcapture %}
			{% unless revistasVistas contains marcadorRevista %}
				{% assign revistasVistas = revistasVistas | append: marcadorRevista %}
				<li>
					{% if miItem.urlItem %}<a href="{{ miItem.urlItem }}" target="_blank" rel="noopener noreferrer">{{ nombreRevista }}</a>{% else %}{{ nombreRevista }}{% endif %}
					<time class="fw-lighter" datetime="{{ miItem.fechaItem | date: '%Y-%m-%d' }}">{{ miItem.fechaItem | date: "%d/%m/%Y" }}</time>
				</li>
			{% endunless %}
		{% endif %}
	{% endfor %}
</ul>

## Mis libros

Los libros y antologías en los que aparezco son:
<p>
	{% assign librosOrdenados = site.libros | sort: "fechaPublicacion" | reverse %}
 
	<ul>
	 {% for miLibro in librosOrdenados %}
		{% if miLibro.nombreItem %}
			<a href="{{ miLibro.url }}" class=""><li><b>{{ miLibro.nombreItem }}</b> , <small><span class="fw-lighter">{{ miLibro.fechaPublicacion }}</span></small></li></a>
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