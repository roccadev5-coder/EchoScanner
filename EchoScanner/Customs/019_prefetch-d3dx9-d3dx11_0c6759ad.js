// prefetch-d3dx9-d3dx11
// UUID: 0c6759ad-7497-41a2-b301-32a5a0ca0eea
// Deobfuscated from 019_prefetch-d3dx9-d3dx11_0c6759ad.json; detection messages, rules and paths preserved.
(function (runtime) {
  const splitText = text => {
    return text.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
  };
  const collectFiles = (filePath, input) => {
    return runtime.walk(filePath, async filePath2 => {
      return input(filePath2);
    });
  };
  const fileNames = ["d3dx9_43.dll", "d3dx11_43.dll"];
  const fileNames2 = ["fivem", "gta5.exe", "acs.exe", "pico_park.exe", "3dsmax.exe", "darksoulsiii.exe", "legobatman3_dx11.exe", "nvcontainer.exe", "blacksquadgame.exe", "payday2_win32_release.exe", "dxsetup.exe", "infinst.exe", "redm", "tos.exe", "limbo.exe", "fcadefbneo.exe", "apb.exe", "infestationlauncher.exe", "zula.exe", "performance_test.exe", "blackshot.exe", "legoninjago_dx11.exe", "bh6.exe", "patcher_cf.exe", "legomarvelavengers_dx11.exe", "farcry4.exe", "rerev2.exe", "arma3_x64.exe", "legobatman3.exe", "legomarvel.exe", "webviewprocess_x64.exe", "pointblank.exe", "fifa14.exe", "letsview.exe", "dayz_x64.exe", "crossfire.exe", "grandchase.exe", "facelift_x64.exe", "farcry3_d3d11.exe", "lunar client.exe", "sekiro.exe", "gta_sa.exe", "cb.exe"];
  const inspectPrefetch = async () => {
    try {
      await collectFiles("C:/Windows/Prefetch", async filePath3 => {
        const lowercaseText = filePath3.substring(filePath3.lastIndexOf("\\") + 1).toLowerCase();
        if (lowercaseText.endsWith(".pf")) {
          const prefetchEntry = await runtime.prefetch(filePath3);
          const mappedEntries = prefetchEntry.files_accessed.map(text2 => {
            return text2.toLowerCase();
          });
          let cache = new Map();
          if (fileNames2.some(entry => {
            return lowercaseText.includes(entry);
          })) {
            return;
          }
          mappedEntries.forEach(entry2 => {
            const value = splitText(entry2);
            if (fileNames.includes(value)) {
              const substring2 = lowercaseText.substring(0, lowercaseText.lastIndexOf("-"));
              if (!cache.has(substring2)) {
                cache.set(substring2, []);
              }
              cache.get(substring2).push(value);
            }
          });
          if (cache.size > 0) {
            Array.isArray(prefetchEntry.last_run_times) ? Math.max(...prefetchEntry.last_run_times) : prefetchEntry.last_run_times;
            cache.forEach((entry3, index) => {
              runtime.result("3o557azp2j4sqtacsoqk [[" + index + "]] f3fskf4ygwjm9e2vvdpq", runtime.severe);
            });
          }
        }
      });
    } catch (error2) {
      console.error(error2);
    }
  };
  inspectPrefetch();
  return runtime.üÕT;
})({
  get global() {
    return global;
  },
  get walk() {
    return walk;
  },
  get prefetch() {
    return prefetch;
  },
  get exports() {
    return exports;
  },
  get result() {
    return result;
  },
  get severe() {
    return severe;
  },
  get üÕT() {
    return üÕT;
  },
  get typeOfExports() {
    return typeof exports;
  }
});
