// Publish a clean dist snapshot without checking out or rewriting another branch.
import {execFileSync} from 'node:child_process'
import {mkdtempSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'

function git(args,opts={}) {
 return execFileSync('git',args,{encoding:'utf8',...opts}).trim()
}
if(git(['status','--porcelain']))throw Error('Commit or isolate work before publishing.')
const src=git(['rev-parse','HEAD'])
const parent=git(['ls-remote','--heads','origin','gh-pages']).split(/\s/)[0]
if(parent)git(['fetch','origin','gh-pages'])
const dir=git(['rev-parse','--absolute-git-dir'])
const env={...process.env,GIT_DIR:dir,GIT_INDEX_FILE:join(mkdtempSync(join(tmpdir(),'everland-')),'index')}
writeFileSync('dist/.nojekyll','')
git(['add','-f','.'],{cwd:'dist',env})
const tree=git(['write-tree'],{cwd:'dist',env})
const sha=git(['commit-tree',tree,...(parent?['-p',parent]:[]),'-m','Publish Greenvale from '+src])
git(['push','origin',sha+':refs/heads/gh-pages'])
console.log(sha)
