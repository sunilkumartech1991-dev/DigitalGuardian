using System.Collections.Concurrent;
using DigitalGuardian.Core.Interfaces;

namespace DigitalGuardian.Infrastructure;

public sealed class InMemoryDeviceTokenStore : IDeviceTokenStore
{
    private readonly ConcurrentDictionary<Guid, string> _tokens = new();

    public Task SaveFcmTokenAsync(Guid userId, string token, CancellationToken cancellationToken = default)
    {
        _tokens[userId] = token;
        return Task.CompletedTask;
    }

    public Task<string?> GetFcmTokenAsync(Guid userId, CancellationToken cancellationToken = default) =>
        Task.FromResult(_tokens.TryGetValue(userId, out var t) ? t : null);
}
