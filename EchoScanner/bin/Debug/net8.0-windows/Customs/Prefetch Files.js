// feito por Vzn

function checkPrefetchFileCount() {
    let fileCount = 0;
    walk('C:/Windows/Prefetch', function(filePath) {
        fileCount++;
    });
    result(fileCount + " Files in Prefetch", good);
    return fileCount;
}
checkPrefetchFileCount();

// feito por Vzn