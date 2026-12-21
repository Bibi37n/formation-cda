touch COMMANDES.md

mkdir -p ./terminal/exercice-cli-1-easy

cd current-training/terminal/exercice-cli-1-easy

mkdir -p portfolio/{src/{css,js,assets/images},docs,scripts}

touch portfolio/{index.html,src/{css/{reset,style}.css,js/main.js}}

echo "test" >> README.md

echo "#Portfolio" >> README.md

cat > .gitignore <<'EOF'
node_modules/
.env
coverage/
EOF

cd portfolio/docs

echo "brouillon 1 
> brouillon 2" >> notes-brouillon.txt

cat notes-brouillon.txt

cd ../..

cp README.md portfolio/docs/README.backup.md

cd portfolio/src/js/

mv main.js app.js

cd ../../..

cd portfolio/docs/

mv notes-brouillon.txt notes.txt

mkdir archive

cd archive/

touch temp-1.tmp temp-2.tmp temp-3.tmp

ls *.tmp

rm *.tmp

find . -name "*.css"

find . -type d -empty

find . -type f | wc -l

grep -rn "brouillon" .

cd scripts/

touch hello.sh

