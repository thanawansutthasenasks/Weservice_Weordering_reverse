using System.Collections.Concurrent;

public static class AppData
{
    public static ConcurrentDictionary<string, object> dic
        = new ConcurrentDictionary<string, object>();
}