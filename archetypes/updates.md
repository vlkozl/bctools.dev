{{- /* Used by `hugo new content updates/YYYY-MM-DD-<slug>.md` (see the "New update post" task).
       The title comes from HUGO_POSTTITLE when set, otherwise from the file name. */ -}}
{{- $name := replaceRE `^\d{4}-\d{2}-\d{2}-` "" .File.ContentBaseName -}}
{{- $title := getenv "HUGO_POSTTITLE" | default (replace $name "-" " " | title) -}}
---
title: {{ printf "%q" $title }}
slug: "{{ $name }}"
date: {{ .Date }}
draft: true # Set 'false' to publish
description: ""
---
