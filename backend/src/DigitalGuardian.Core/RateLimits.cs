namespace DigitalGuardian.Core;

public static class RateLimits
{
    public const int AnonymousDaily = 5;
    public const int AuthenticatedMonthly = 10;
    public const int ContactDaily = 5;
}
