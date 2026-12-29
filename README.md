# P Sivadhanushya: personal homepage

Built on [luost26/academic-homepage](https://github.com/luost26/academic-homepage) (MIT licence, see `LICENSE`).

## Put it online

1. Create a public GitHub repository named `sivadhanushya98.github.io`.
2. Upload everything in this folder to it (including `_config.yml` and the folders starting with `_`).
3. In **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. The site appears at <https://sivadhanushya98.github.io> after a minute or two.

## Edit it

| To change | Edit |
| --- | --- |
| Bio, links, education, jobs, awards | `_data/profile.yml` |
| Photo | replace `assets/images/photos/portrait.jpg` |
| CV | replace `assets/files/Sivadhanushya_CV.pdf` |
| Papers | one file each in `_publications/2026/`; uncomment `links:` to add paper or code links |
| News | one file each in `_news/` (only the month is shown) |

Preview locally with `bundle install`, then `bundle exec jekyll serve`.
