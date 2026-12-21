---
title: "{{ replaceRE `^\d{4}-\d{2}-\d{2}-` "" .File.ContentBaseName | humanize }}"
date: "{{ now.Format "2006-01-02" }}"
tags: ["note", "100DaysToOffload"]
---

