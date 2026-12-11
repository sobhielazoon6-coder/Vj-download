import * as ResEdit from 'resedit';
import * as PELibrary from 'pe-library';
import fs from 'fs';
const [exe, ico, NAME0] = process.argv.slice(2); const NAME = NAME0 || 'vj'; const MAJ = Number((NAME.match(/(\d+)$/) || [0, 1])[1]);
const data = fs.readFileSync(exe);
const exeObj = PELibrary.NtExecutable.from(data, { ignoreCert: true });
const res = PELibrary.NtExecutableResource.from(exeObj);
const iconFile = ResEdit.Data.IconFile.from(fs.readFileSync(ico));
const groups = ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
const gid = groups.length ? groups[0].id : 1;
const lang = groups.length ? groups[0].lang : 1033;
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries, gid, lang, iconFile.icons.map(i => i.data));
const vi = ResEdit.Resource.VersionInfo.fromEntries(res.entries);
for (const v of vi) {
  const l = v.getAllLanguagesForStringValues()[0] || { lang: 1033, codepage: 1200 };
  v.setStringValues(l, { FileDescription: NAME, ProductName: NAME, InternalName: NAME, OriginalFilename: NAME + '.exe', CompanyName: 'Az', LegalCopyright: 'Az' });
  v.setFileVersion(MAJ, 0, 0, 0); v.setProductVersion(MAJ, 0, 0, 0);
  v.outputToResourceEntries(res.entries);
}
res.outputResource(exeObj);
fs.writeFileSync(exe, Buffer.from(exeObj.generate()));
console.log('icon set', gid, lang);
