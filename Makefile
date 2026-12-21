.PHONY: serve build post optimize-image

serve:
	hugo server

build:
	hugo build --gc --minify --cleanDestinationDir

# Usage: make post title="My first post"
post:
	@if [ -z "$(title)" ]; then \
		echo "Usage: make post title=\"My first post\""; \
	else \
		slug=$$(printf "%s" "$(title)" | tr -cs '[:alnum:]' '-' | tr 'A-Z' 'a-z' | sed 's/^-//;s/-$$//'); \
		hugo new content "posts/$$(date +%Y-%m-%d)-$$slug.md"; \
	fi

optimize-image:
	@if [ -z "$(file)" ]; then \
		echo "Usage: make optimize-image file=<file_path>"; \
	else \
		magick mogrify -format jpeg -sampling-factor 4:2:0 -strip -quality 80 -interlace JPEG -colorspace sRGB "$(file)"; \
		echo "Optimized $(file)"; \
	fi
